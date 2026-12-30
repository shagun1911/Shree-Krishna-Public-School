/**
 * Last step of `npm run build`: writes every page as its own HTML file with its full text, title,
 * description and address, so Google and WhatsApp read it without running JavaScript.
 * Unknown addresses get 404.html with a real 404 status.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { pages } from './generate-sitemap.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const { render } = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href);
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Replaces exactly one match, or stops the build. Functions as replacements keep "$" in the text as it is. */
function swap(html, pattern, text) {
  if ((html.match(new RegExp(pattern, 'g')) ?? []).length !== 1) throw new Error(`index.html should match ${pattern} exactly once`);
  return html.replace(pattern, () => text);
}

async function write(path, file, { noindex = false } = {}) {
  const { html, seo } = await render(path);
  if (!seo?.title || !/<h1[\s>]/.test(html)) throw new Error(`${path}: no title or main heading was rendered`);
  if (/<div hidden="" id="S:|<div hidden id="S:|\$RC/.test(html)) throw new Error(`${path}: some text is hidden until JavaScript runs`);
  let out = swap(template, /<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>`);
  out = swap(out, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(seo.title)}" />`);
  if (seo.description) {
    out = swap(out, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(seo.description)}" />`);
    out = swap(out, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(seo.description)}" />`);
  }
  out = swap(out, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${seo.url}" />`);
  out = swap(out, /<link rel="canonical"[^>]*>/, noindex ? '' : `<link rel="canonical" href="${seo.url}" />`);
  if (noindex) out = swap(out, /<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />');
  // Only the homepage shows the big photo that index.html loads early.
  if (path !== '/') out = swap(out, /\s*<link rel="preload" as="image"[^>]*>/, '');
  out = swap(out, /<div id="root"><\/div>/, `<div id="root">${html}</div>`);
  mkdirSync(dirname(join(dist, file)), { recursive: true });
  writeFileSync(join(dist, file), out);
}

for (const { path } of pages) await write(path, path === '/' ? 'index.html' : `${path.slice(1)}/index.html`);
await write('/login', 'login/index.html', { noindex: true });
await write('/no-such-page', '404.html', { noindex: true });
rmSync(join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Wrote ${pages.length + 2} pages`);

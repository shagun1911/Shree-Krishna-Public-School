/**
 * Makes WebP copies of every photo in public/images, in two widths,
 * under public/images/opt/ (same folder structure, spaces become "_").
 *
 *   node scripts/optimize-images.js
 *
 * Run it again after adding photos. The <Img> component in
 * src/components/ui/Img.jsx picks these files up automatically.
 */
import sharp from 'sharp';
import { readdirSync, statSync, mkdirSync, existsSync } from 'fs';
import { join, dirname, relative, extname } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images');
const out = join(root, 'opt');
const WIDTHS = [640, 1280];

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (p === out) return [];
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

let made = 0;
for (const file of walk(root)) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const rel = relative(root, file).replace(/\s+/g, '_');
  const base = rel.slice(0, -extname(rel).length);
  for (const w of WIDTHS) {
    const target = join(out, `${base}-${w}.webp`);
    if (existsSync(target)) continue;
    mkdirSync(dirname(target), { recursive: true });
    await sharp(file)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 74 })
      .toFile(target);
    made++;
  }
}
console.log(`optimize-images: ${made} files written to public/images/opt`);

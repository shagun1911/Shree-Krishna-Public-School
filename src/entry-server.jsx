import React from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { seoOf } from './components/ui';

/** One page as finished HTML, plus the title and description it asked for. Used only while building. */
export async function render(path) {
  seoOf.current = null;
  let failed = null;
  const { prelude } = await prerender(
    <React.StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </React.StrictMode>,
    // Infinity: keep all text in place. By default React moves large parts into a hidden block that needs JavaScript.
    { progressiveChunkSize: Infinity, onError: (e) => { failed = e; } },
  );
  const html = await new Response(prelude).text();
  if (failed) throw failed;
  return { html, seo: seoOf.current };
}

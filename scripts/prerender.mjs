// Writes each page's rendered HTML into its built index.html.
//
// Runs after `vite build` (the client) and `vite build --ssr src/prerender.tsx
// --outDir dist-ssr` (the server bundle); see the "build" script in
// package.json. Only Node is needed, so it also runs in the deploy workflow.

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const { pages, render } = await import(
  pathToFileURL(`${root}dist-ssr/prerender.js`).href
);

const placeholder = '<div id="root"></div>';

for (const path of Object.keys(pages)) {
  const file = `${root}dist${path}index.html`;
  const html = await readFile(file, "utf8");
  if (!html.includes(placeholder)) {
    throw new Error(`${file} has no empty ${placeholder} to fill`);
  }
  const body = render(path);
  await writeFile(
    file,
    html.replace(placeholder, `<div id="root">${body}</div>`),
  );
  console.log(`Pre-rendered ${path} (${(body.length / 1024).toFixed(0)} kB)`);
}

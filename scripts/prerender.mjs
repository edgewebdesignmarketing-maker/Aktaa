// Writes one static HTML file per page, so content shows and gets indexed without JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";

const { isLive, paths, render, sitemap } = await import("../.ssr/entry-server.js");
const dist = new URL("../dist/", import.meta.url);
const template = await readFile(new URL("index.html", dist), "utf8");
for (const marker of ["<!--head-->", "<!--app-->"])
  if (!template.includes(marker)) throw new Error(`${marker} missing in dist/index.html`);

for (const path of [...paths, "/404"]) {
  const { head, body } = render(path);
  const html = template.replace("<!--head-->", () => head).replace("<!--app-->", () => body);
  await writeFile(new URL(path === "/" ? "index.html" : `${path.slice(1)}.html`, dist), html);
}
if (isLive) await writeFile(new URL("sitemap.xml", dist), sitemap());
await rm(new URL("../.ssr", import.meta.url), { recursive: true });

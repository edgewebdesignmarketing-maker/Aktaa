import { renderToString } from "react-dom/server";
import App, { getPage, pages } from "./App";
import { jsonLd, site } from "./site";

export const paths = Object.keys(pages);

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function render(path: string) {
  const { title, description } = getPage(path);
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    site.live && path in pages
      ? `<link rel="canonical" href="${site.url}${path}" />`
      : `<meta name="robots" content="noindex" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="de_AT" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:image" content="${site.url}/images/empfang.webp" />`,
    path === "/" && `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
  ];
  return { head: head.filter(Boolean).join("\n    "), body: renderToString(<App path={path} />) };
}

export const sitemap = () =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((path) => `  <url><loc>${site.url}${path}</loc></url>`)
    .join("\n")}\n</urlset>\n`;

export const isLive = site.live;

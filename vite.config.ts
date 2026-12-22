import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { jsonLd, site } from "./src/site.ts";

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "site-head",
      transformIndexHtml: (html) => ({
        html: html.replace("%TITLE%", site.title),
        tags: [
          { tag: "meta", attrs: { name: "description", content: site.description } },
          { tag: "script", attrs: { type: "application/ld+json" }, children: JSON.stringify(jsonLd) },
        ],
      }),
    },
  ],
});

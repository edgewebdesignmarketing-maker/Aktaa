# Ordination Dr. Ghazwan Aktaa

Website of the dental practice. Vite, React, TypeScript, Tailwind CSS v4, shadcn folder structure. Every page is prerendered to static HTML.

```bash
npm install
npm run dev     # local development
npm run build   # static site in dist/
```

- `src/site.ts`: name, address, phone, email, hours, rating, structured data
- `src/content.ts`: navigation, services, questions
- `src/App.tsx`: list of pages with their titles and descriptions
- `src/styles.css`: colours, fonts, type and spacing tokens

## Launch

1. Fill the `[...]` parts in `src/pages/legal.tsx` and have the practice check both legal pages.
2. Have the practice confirm hours, insurance, email address and services.
3. In `src/site.ts` set `url` to the final domain and `live` to `true`. That removes `noindex` and adds the sitemap.

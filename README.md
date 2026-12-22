# Demo: Ordination Dr. Aktaa Ghazwan

One-page demo site. Vite, React, TypeScript, Tailwind CSS v4, shadcn folder structure, prerendered to static HTML.

```bash
npm install
npm run dev     # local development
npm run build   # static site in dist/
```

- `src/site.ts`: name, address, phone, rating, page title, structured data
- `src/styles.css`: colours, fonts, type and spacing tokens
- `src/components/ui/`: shimmering headline
- `public/images/`: photos of the practice

Before going live: fill the `[...]` placeholders and remove the `noindex` line in `index.html`. Connect the appointment form in `src/components/appointment-form.tsx`; it does not send anything yet.

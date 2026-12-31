# calumod.ie — Starter Lab

Personal site for Calum O'Donoghue: a living CV plus the home of **Net Social** and
**Net Ranker**. Static Astro + Tailwind 4, no JS framework, no analytics, no cookies.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Starter Lab home: trainer card, three starter capsules, about |
| `/apps/` | All apps and experiments — Net Social, Net Rank Builder, Net Ranker, Avenue GP, Storm UI |
| `/net-social/` | Net Social product page (links to the PWA at `/net-social/app/` and the Android closed test) |
| `/net-ranker/` | Net Ranker coming-soon page |
| `/privacy/` | Net Social privacy policy |
| `/404` | Not found page |

## Commands

```sh
npm install
npm run dev       # local dev server
npm run build     # static build into dist/
npm run preview   # serve dist/ locally
npm run test      # build + scripts/check.mjs (routes, links, copy guards)
```

## Before deploy

- The Net Social PWA is not in this repo. Drop its built files into `dist/net-social/app/`
  at deploy time. `scripts/check.mjs` allow-lists `/net-social/app/` until then.
- `SITE_URL` in `src/config.ts` is `https://calumod.ie`; all internal links are root-relative
  so the site also works from a Worker without a custom domain.
- Fully static: an assets-only Worker (`wrangler.toml` can be added at deploy time).

## Editing content

- Site links and page copy: `src/config.ts` and the pages in `src/pages/`.
- Design tokens and component styles: `src/styles/global.css`.
- Images: `public/images/` (pixel avatar + capsule art extracted from the Stitch reference).

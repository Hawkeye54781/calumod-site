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

## Deploy

One Cloudflare Worker (`calumod`, currently previewed at `https://calumod.calumod21.workers.dev`)
serves this site, the Net Social PWA at `/net-social/app/`, and the licence API at
`/net-social/api/*` (source: `../net-social/workers/licence/`).

```sh
npm run prep:deploy   # builds net-social PWA + this site, copies PWA into dist/, bundles worker
npm run deploy        # prep:deploy + wrangler deploy (needs Cloudflare auth)
```

Secret bindings set once with `wrangler secret put`: `STRIPE_SECRET_KEY`, `LICENCE_PRIVATE_KEY`,
`RESEND_API_KEY`. Non-secret vars (Stripe price ids, `VISIBLE_PRODUCTS`) live in `wrangler.toml`.

`SITE_URL` in `src/config.ts` is `https://calumod.ie`; all internal links are root-relative so the
site works from the workers.dev URL until the custom domain is attached.

## Editing content

- Site links and page copy: `src/config.ts` and the pages in `src/pages/`.
- Design tokens and component styles: `src/styles/global.css`.
- Images: `public/images/` (pixel avatar + capsule art extracted from the Stitch reference).

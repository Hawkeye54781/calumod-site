# calumod.com — Calum O'Donoghue portfolio

Personal site for Calum O'Donoghue: a living CV plus the home of **Net Social** and
**Net Ranker**. Static Astro + Tailwind 4, no JS framework, no analytics, no cookies.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: trainer card, the three apps in one list, other projects, about |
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

One Cloudflare Worker (`calumod`, live at `https://calumod.com`, `www` 308-redirects to apex)
serves this site, the Net Social PWA at `/net-social/app/`, and the licence API at
`/net-social/api/*` (source: `../net-social/workers/licence/`).

```sh
npm run prep:deploy   # builds net-social PWA + this site, copies PWA into dist/, bundles worker
npm run deploy        # prep:deploy + wrangler deploy (needs Cloudflare auth)
```

Secret bindings set once with `wrangler secret put`: `STRIPE_SECRET_KEY`, `LICENCE_PRIVATE_KEY`,
`RESEND_API_KEY`. Non-secret vars (live Stripe price ids, `VISIBLE_PRODUCTS`, `RESEND_FROM`) live in `wrangler.toml`.

`SITE_URL` in `src/config.ts` is `https://calumod.com`; all internal links are root-relative.
`calumod.ie` will become the main domain once approved (swap `SITE_URL`, add it as a custom
domain, redirect `.com` to `.ie`).

## Editing content

- Site links and page copy: `src/config.ts` and the pages in `src/pages/`.
- Design tokens and component styles: `src/styles/global.css`.
- Images: `public/images/` (pixel avatar + capsule art extracted from the Stitch reference).

# Prime

Landing page for [Prime](https://primelounge.club/), the gaming clubs in Warsaw and Wrocław: PC gaming, sim racing, cinema, karaoke, and bar. Instagram: [@prime_warsaw](https://www.instagram.com/prime_warsaw/) and [@prime_wroclaw](https://www.instagram.com/prime_wroclaw/).

The site is static. There is no backend or environment configuration.

## Stack

Vite · React · TypeScript · Tailwind · GSAP · pnpm

The publish workflow uses Node 22 and pnpm 9.15.4.

## Commands

```bash
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
pnpm preview
pnpm assets
```

`pnpm build` writes the finished site to `dist`. `pnpm assets` rebuilds the web images and hero videos from `assets-src` into `src/site/assets`.

## Layout

- `index.html` and `pl/index.html` — the English and Polish entry pages, including the analytics tags
- `src/site` — the page (sections, components, hooks, styles)
- `src/site/copy` — all user-facing text in `en.json` and `pl.json`
- `src/site/lib` — venues, URLs, SEO, booking, palette, and motion helpers
- `src/site/bits` — motion and WebGL pieces used by the page
- `src/site/assets` — images and video the page imports
- `assets-src` — full-quality originals for the compress script
- `public` — favicon, social preview image, `robots.txt`, `sitemap.xml`, and `.htaccess`
- `img` — images hosted alongside the site
- `docs` — SEO notes, the venue-page plan, and maintenance guides
- `vite.config.ts` — build setup, SEO markup, venue pages, and the 404 page
- `instagram_ref/` — moodboard only; do not import it

## Languages and URLs

English is at `/` and Polish is at `/pl/`. The language switcher links between them.

Each section has its own path, such as `/offers/` or `/pl/offers/`. These paths open the same page at that section.

Each club has its own HTML page in both languages: `/mennica/`, `/mokotow/`, and `/wroclaw/`, plus the same three under `/pl/`. Each one has its own title, description, and canonical URL.

## Page

| Section | Path | Source | What it shows |
| --- | --- | --- | --- |
| Hero | `/` | `src/site/sections/hero` | Intro and booking |
| Zones | `/zones/` | `src/site/sections/zones` | Play zone, sim racing, bar, karaoke, private room, cinema hall, relax zone, and PC prices |
| Offers | `/offers/` | `src/site/sections/offers.tsx` | Welcome combo: free first hours, cashback, regular-guest and package discounts, hourly rate, birthday gift, and the luck bill |
| Events | `/events/` | `src/site/sections/scene-events.tsx` | Tournaments, parties, and match nights |
| Addresses | `/addresses/` | `src/site/sections/locations` | The three clubs, with maps and phone numbers |
| Reviews | `/reviews/` | `src/site/sections/scene-reviews` | Google reviews and partner logos |
| Questions | `/questions/` | `src/site/sections/scene-questions.tsx` | Questions and answers |
| Atmosphere | `/atmosphere/` | `src/site/sections/atmosphere` | Photo masonry |
| App | `/app/` | `src/site/sections/scene-app.tsx` | The SENET partner app |
| Contact | `/contact/` | `src/site/sections/scene-basement` | Contacts, social links, and franchise |

Franchise opens a Gmail draft to `franchise@primelounge.club`. Clicking the address copies it.

## Editing content

- **Text:** change both `src/site/copy/en.json` and `src/site/copy/pl.json`. Prices, discounts, opening hours, and the club code live under `facts` and are inserted into sentences as `{placeholders}`.
- **Club details:** names, addresses, and displayed phone numbers are under `venues` in the copy files. Dialable phone numbers, coordinates, map links, and social links are in `src/site/lib/seo.ts`.
- **Booking:** the booking link is in `src/site/lib/booking.ts`.
- **Analytics:** Google Tag Manager, Microsoft Clarity, and Meta Pixel are set in both `index.html` and `pl/index.html`.

## Deployment

Every push to `main` runs `.github/workflows/publish.yml`. It builds the site and publishes it to the `deploy` branch:

- the contents of the build output are published at the branch root, ready to serve directly
- `img/` — the hosted images, kept between builds

Production hosting is Plesk. Set the document root to `primelounge.club/dist`, where Plesk deploys the root of the `deploy` branch. `public/.htaccess` is copied into the build output and handles redirects, section paths, and the 404 page on Apache. `vercel.json` has the matching rules for Vercel previews.

To refresh the hosted images, follow [Redeploy the img folder](docs/redeploy-img.md).

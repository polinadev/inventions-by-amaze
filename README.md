# Inventions by A\Maze

Bilingual website for Inventions, the Nikola Tesla-inspired cocktail bar inside A\Maze Old Port in Montréal. The bar is the primary product; escape games are presented as an optional addition. The site combines the current menu, cocktail stories, private-event inquiries, team-building packages, venue information, and official A\Maze links.

## Routes and production domain

The canonical production origin is `https://inventionsmtl.com`. Until DNS and Cloudways are switched, the current GitHub Pages deployment remains the legacy preview:

- English: https://polinadev.github.io/inventions-by-amaze/
- Français: https://polinadev.github.io/inventions-by-amaze/fr/
- Team building: https://polinadev.github.io/inventions-by-amaze/team-building/
- Événements de groupe: https://polinadev.github.io/inventions-by-amaze/fr/evenements-de-groupe/
- Cocktail bar: https://polinadev.github.io/inventions-by-amaze/cocktail-bar-old-montreal/
- Bar à cocktails: https://polinadev.github.io/inventions-by-amaze/fr/bar-a-cocktails-vieux-montreal/
- Menu and permanent QR destination: `https://inventionsmtl.com/menu/`
- French menu: `https://inventionsmtl.com/fr/menu/`
- Private events: `/private-events/` and `/fr/evenements-prives/`
- Escape games: `/escape-games/` and `/fr/jeux-evasion/`
- FAQ: `/faq/` and `/fr/faq/`

Every push to `main` runs `.github/workflows/deploy-pages.yml`. The workflow installs locked dependencies, runs lint and the full test suite, builds the bilingual static site, and deploys `pages-dist` to GitHub Pages.

## Requirements and installation

- Node.js `22.13.0` or newer
- npm

```bash
cd "/Users/polina/Documents/old port operations/inventions-local-site"
npm ci
cp .env.example .env.local
```

No secrets or external APIs are required. `.env.example` documents the Pages base path used by the static build.

## Local development

```bash
npm run dev
```

Open http://localhost:3000. Alternatively, double-click `Start Inventions.command` in Finder.

To share on the same Wi-Fi:

```bash
npm run dev:lan
ipconfig getifaddr en0
```

Open `http://YOUR-MAC-IP:3000` on the other device. The Mac must stay awake and allow Node through the macOS firewall.

## Production builds and checks

```bash
npm run lint
npm test
```

`npm test` performs:

1. Vinext production build.
2. Server-rendered English, French, focused SEO-page, and event-page tests.
3. GitHub Pages client and SSR builds.
4. Static SEO, localization, route, sitemap, structured-data, price, and official-link tests.

To preview the exact Pages artifact:

```bash
PAGES_BASE=/inventions-by-amaze/ npm run build:pages
PAGES_BASE=/inventions-by-amaze/ npm run preview:pages -- --host 127.0.0.1
```

To build the Cloudways/custom-domain artifact at the web root:

```bash
PAGES_BASE=/ npm run build:pages
```

The printed on-location QR code should use `https://inventionsmtl.com/menu/`. This stable first-party URL opens the full interactive menu immediately and can later be redirected without reprinting the physical QR.

## Deployment

Normal release path:

```bash
git add .
git commit -m "Describe the change"
git push origin main
gh run watch
```

Manual rebuild, if needed:

```bash
gh workflow run deploy-pages.yml
```

The release is complete only after the Pages workflow succeeds and the homepage, French homepage, menu, private-events, team-building, escape-games, FAQ, sitemap, and representative French routes are checked on the live URL.

## SEO implementation

- Fully prerendered HTML for all 14 public routes.
- Unique English/French titles and descriptions.
- Self-referencing canonicals and reciprocal `en-CA` / `fr-CA` / `x-default` `hreflang` links.
- Open Graph and Twitter cards.
- Schema.org `BarOrPub`, `Organization`, `WebPage`, `Menu`, and `Service` JSON-LD.
- Generated `robots.txt` and XML sitemap.
- Semantic headings, descriptive image alt text, official A\Maze relationship links, and local Montréal address data.
- Optimized WebP cocktail, venue, and game images plus reduced-motion support.
- Responsive hero, venue, logo, and cocktail artwork sources reduce mobile transfer size while preserving the high-resolution source assets.
- A dedicated secondary `I` monogram for compact footer and hospitality touchpoints, derived from the wine-glass application rather than repeating the full hero lockup.
- The owner-supplied `Inventions-logo-2026.psd` is the source of truth for the primary lockup. Transparent full-size and compact WebP exports preserve the complete lightning `I`, the centred upper medallion, and the embedded A\Maze signature without CSS cropping, blend modes, or a baked-in navy rectangle.
- CTA links share one accessible `CtaArrow` component and one restrained horizontal hover treatment. Decorative separators use `✦`; back links and buttons remain arrowless.
- The favicon family uses the centred `I`-in-circle monogram with optical padding at SVG, 32 px, 180 px, 192 px, and 512 px sizes.
- The approved hero description states plainly that Inventions is a Tesla-inspired cocktail bar inside A\Maze Old Port and that no escape-game booking is required to visit the bar; the French version carries the same meaning.
- Direct, intent-matched pages for `cocktail bar Old Montreal`, menu, private events, team building, escape games, and FAQ in English and French.
- A private-event inquiry form that prepares an email locally; the static site does not transmit or store form data.
- The hero and event pages use recent owner-supplied venue photography optimized for web delivery.
- The standalone English and French menu routes reuse the homepage menu UI, including categories, glass illustrations, taste profiles, and expandable cocktail-story cards.
- Internal pages share the same compact mobile header, with the language switch immediately beside the menu button.

## Content sources

Current operational facts should be verified against:

- https://www.amazemontreal.com/old-port-escape-room-restaurant
- https://www.amazemontreal.com/fr/jeu-devasion-et-restaurant-vieux-port
- https://www.amazemontreal.com/old-port-menu
- https://www.amazemontreal.com/team-building-activity
- https://www.amazemontreal.com/fr/evenement-corporatif
- the official Old Port game pages and A\Maze-owned venue photography
- `OldPort Cocktail 2026.pdf`, supplied by the owner, for cocktail-story narrative direction

Current owner-approved overrides: House-Roasted Nuts `$8`; Olives or Pickles `$6`.

See [Bugs.md](./Bugs.md) for resolved issues and known limitations. Confirm image reuse rights, menu details, prices, hours, and group-package availability before treating the site as the permanent production source of truth.

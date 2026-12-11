# Cat Petting Simulator

Unofficial fan site for [Pet the Cat](https://petthecat.fun/), the free browser game by zubu. The home page embeds the live game and adds an original guide. The game, the cats, and the text on petthecat.fun belong to their creator.

This site is not affiliated with the developer.

## Structure

```
public/                 static site (Worker assets)
  index.html            game embed, guide, FAQ
  about.html            what this fan site is
  privacy.html          AdSense-ready privacy policy
  terms.html            site terms
  contact.html          mailto contact
  404.html              missing pages
  css/styles.css
  js/site-config.js     AdSense, GA4, and the contact address
  js/main.js            fullscreen, embed fallback, ads, analytics
  robots.txt
  sitemap.xml
  favicon.svg
  og.png                Open Graph / Twitter image
src/index.js            Worker: www to apex redirect, then static assets
wrangler.jsonc          Worker name, assets, custom domains
design/                 source layout for og.png and the app icon
```

Canonical URLs use `https://catpettingsim.com` with no trailing slash except the home page (`/about`, not `/about/`). Cloudflare's `auto-trailing-slash` setting matches that: `about.html` is served at `/about`.

## Local preview

```bash
npm install
npm run check
npx wrangler dev
```

`npm run check` runs the unit tests and checks that every page has the SEO tags, the footer disclaimer, matching FAQ text, and empty ad ids.

Open the printed local URL. The game frame loads `https://petthecat.fun/` from your browser, so the preview machine needs network access for the embed itself.

## AdSense and Google Analytics

Edit **one file**: [`public/js/site-config.js`](public/js/site-config.js).

| Field | What to paste |
| --- | --- |
| `adsensePublisherId` | Publisher id, including the `ca-pub-` prefix |
| `adSlots.belowStage` | Numeric slot id for the unit under the game |
| `adSlots.midContent` | Numeric slot id for the unit under the guide |
| `ga4MeasurementId` | GA4 measurement id, like `G-XXXXXXXXXX` |

Leave a value as `""` to keep that tag off. Empty values do not load Google's scripts, which keeps the page fast until you are ready.

When the publisher id is valid, `public/js/main.js` adds:

```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-YOUR_ID" crossorigin="anonymous"></script>
```

When the measurement id is valid, it adds the gtag.js snippet for that id. Do not paste either snippet into the HTML files.

Both ad slots are in normal document flow, below the game, and labeled "Advertisement". They are hidden until a slot id is set. CSS does not use fixed positioning, so an ad cannot cover the iframe.

The contact address is `contactEmail` in the same file. The privacy, terms, and contact pages also contain that address for visitors without JavaScript. Keep them the same. `npm run check` fails if the mailto links drift.

Before you send the site to AdSense, replace `hello@catpettingsim.com` with a mailbox you actually read.

## Deploy

Do this from a machine logged into the Cloudflare account that owns the `catpettingsim.com` zone. This repo does not deploy itself.

```bash
npm install
npx wrangler login
npx wrangler deploy
```

`wrangler.jsonc` names the Worker `catpettingsim`, serves `public/`, and uses compatibility date `2026-12-11`.

### Custom domains

The zone's nameservers have to be on Cloudflare before the domains can attach. `npx wrangler deploy` uses the routes in `wrangler.jsonc` to add both hostnames as custom domains:

- `catpettingsim.com`
- `www.catpettingsim.com`

Cloudflare creates the DNS records and certificates. You can confirm them in the dashboard under Workers & Pages → catpettingsim → Settings → Domains & Routes.

If deploy fails because the zone is not active yet, wait until the nameservers have switched, then run `npx wrangler deploy` again.

### www to apex

Requests to `www.catpettingsim.com` get a 301 to the same path and query on `https://catpettingsim.com`. The Worker has to see the www request before static files are served (`assets.run_worker_first`), and both hostnames have to be custom domains on this Worker. A custom domain only matches its own hostname, so attaching the apex alone would not receive www traffic.

The `workers.dev` preview hostname is left alone so you can still open a deployment before DNS is finished. Canonical tags always point at `https://catpettingsim.com`.

## Embed check

Checked `https://petthecat.fun/` on December 11, 2026:

- The response had no `X-Frame-Options` header.
- The response had no `Content-Security-Policy` header.
- The HTML had no CSP meta tag and no frame-busting script.

Browsers allow the embed unless a visitor's network or extension blocks it. The home page still shows a **Play on petthecat.fun** link, and replaces the frame with that link if the embed does not load.

The creator's terms allow framing when the source is not hidden. The game stage names zubu and links to petthecat.fun. The footer states that this is an unofficial fan site and that the game belongs to its creator.

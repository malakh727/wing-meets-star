# Deploying to Cloudflare Pages

The site is fully static: `astro build` writes plain HTML, CSS and JS to `dist/`. It needs no server, adapter, environment variables or secrets.

## One-time setup

1. In the Cloudflare dashboard, open **Workers & Pages** and click **Create**.
2. **Create** makes a Worker by default. Instead, use the **"Looking to deploy Pages? Get started"** link at the bottom (or the **Pages** tab if it is shown), then **Import an existing Git repository** and pick `malakh727/wing-meets-star`.
3. Settings:

   | Setting | Value |
   |---|---|
   | Project name | `wing-meets-star` (gives `wing-meets-star.pages.dev`) |
   | Production branch | `master` |
   | Framework preset | Astro |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Root directory | empty (repo root) |
   | Environment variable | `NODE_VERSION` = `24` |

4. **Save and Deploy**. Every push to `master` then redeploys.

Cloudflare does not refuse a project name whose `pages.dev` address is already used by someone else: it quietly adds a few random characters (for example `reading-tracker-6gf.pages.dev`). After the first deploy, check the address on the project page. If it is not `wing-meets-star.pages.dev`, update the Wing Meets Star `liveUrl` in `src/content/portfolio/en.md` and `ar.md` to match.

## Checks after deploying

- `/`, `/ar/`, `/blog/`, `/stars/` and `/portfolio/` load.
- `/does-not-exist` shows the English "This star isn't on the map" page with HTTP status 404.
- `/ar/does-not-exist` shows the Arabic not-found page with status 404.

## How not-found pages work

Cloudflare Pages serves the nearest `404.html` for a missing path. `src/pages/404.astro` builds to `dist/404.html`. Astro builds `src/pages/ar/404.astro` as `dist/ar/404/index.html`, so a small integration in `astro.config.mjs` (`arabic-404`) moves it to `dist/ar/404.html` after the build. Without any `404.html`, Pages would treat the site as a single-page app and answer every missing URL with the homepage and status 200.

## Moving off Vercel

1. Deploy on Pages and run the checks above.
2. Point everything at the new URL: the GitHub repo's "About" website, your CV and profiles. The portfolio pages already link to `https://wing-meets-star.pages.dev/`.
3. Delete the Vercel project.

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # writes dist/
npx wrangler pages dev dist   # serve dist/ with Cloudflare's runtime, including 404 behaviour
```

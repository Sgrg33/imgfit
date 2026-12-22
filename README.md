# Image Fitness Centre website

A one-page static site, hosted on Cloudflare's free plan.

- `public/` is what visitors get. Edit `public/index.html` to change the page.
- `src/styles.css` and `tailwind.config.js` generate `public/styles.css`. Run `npm run build` after changing styles or adding new Tailwind classes.
- `originals/` holds the full-size source images. They are not published.

## Run it locally

    npm install
    npm run build
    npm run dev

## Hosting on Cloudflare

Import this repository as a Worker in the Cloudflare dashboard, with:

- Project name: `imgfit` (the same as `name` in `wrangler.jsonc`)
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

Every push to `main` then publishes the site.

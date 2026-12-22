# Image Fitness Center website

A one-page static site, hosted on Cloudflare's free plan.

- `public/` is what visitors get. Edit `public/index.html` to change the page.
- `src/styles.css` and `tailwind.config.js` generate `public/styles.css`. Run `npm run build` after changing styles or adding new Tailwind classes.
- `public/videos/home.mp4` is the looping video behind the home banner, cut and compressed from [Pexels video 8956006](https://www.pexels.com/video/8956006/) (free to use under the [Pexels licence](https://www.pexels.com/license/)).
- The snowflakes show only during December 2026. See `snow-script` in `public/index.html` to remove them.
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

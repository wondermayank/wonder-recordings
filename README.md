# Wonder Recordings

Free screen recorder, video editor and screenshot editor that runs in your browser.
By [wondermayank](https://wondermayank.in) · live at **recordings.wondermayank.in**

Recordings never leave your device: no account, no uploads, no analytics. Recording, editing and exporting all happen
in the browser, and files are saved in its local storage (IndexedDB).

## Features

- Record screen, window or tab with camera and microphone; pause, resume, floating pop-out controls, crash recovery.
- Editor: trim, cut, speed, crop, zoom, webcam layouts, backgrounds, audio and annotations.
- Export MP4, WebM and GIF; screenshots export as PNG, JPG or WebP.
- Screenshot editor: annotate, blur, frame and beautify.
- Project files (`.wonderrec`) to move an edit to another computer.
- Guided tour (Intro.js) for new visitors. Clay design, light and dark theme, dock-only navigation.

## Run it

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm start          # serve out/ locally
```

Screen capture needs `https://` or `localhost`. Checks: `npm run lint`, `npm run typecheck`, `npm run test:unit`.

## Deploy on Cloudflare Pages

Wrangler (Cloudflare's CLI) is built in, so one command builds and publishes the site:

```bash
npm run cf:login   # once: opens the browser to sign in to Cloudflare
npm run deploy     # builds, then uploads out/ to the "wonder-recordings" Pages project
npm run cf:preview # optional: test the built site locally the Cloudflare way
```

The first `npm run deploy` creates the Pages project for you. Then add the custom domain
`recordings.wondermayank.in` in Cloudflare (Workers & Pages, wonder-recordings, Custom domains).

**Auto-deploy from Git instead:** connect the repo in Cloudflare Pages and set build command `npm run build`,
output directory `out`, variable `NODE_VERSION` = `22`. Every push then publishes automatically.

`wrangler.jsonc` and `public/_headers` (security headers) are already set up. **Vercel** also works: `vercel.json`.

The site lives at the root of its subdomain, so no base path is needed. Pages like `/record` are served from
`record.html`. The Content Security Policy in `src/app/layout.tsx` blocks requests to other websites;
keep it, it backs the privacy promise.

## Customise

Name, links and loader colour: `src/config/site.ts`. Design tokens: `src/app/clay.css`, mapped to Tailwind in
`src/app/globals.css`. Tour steps: `src/components/tour.tsx`.

## Licence

MIT, see [LICENSE](LICENSE).

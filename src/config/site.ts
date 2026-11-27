/** One place for the brand, links and contact details. Change these and the whole site follows. */
export const site = {
  name: "Wonder Recordings",
  by: "wondermayank",
  tagline: "Free screen recorder, video editor and screenshot editor",
  description:
    "Wonder Recordings by wondermayank is a free screen recorder, video editor and screenshot editor that runs in your browser. No account, no uploads: recordings stay on your device.",
  url: "https://recordings.wondermayank.in",
  home: "https://wondermayank.in",
  contact: "https://wondermayank.in/contact",
  terms: "https://wondermayank.in/terms",
  privacy: "https://wondermayank.in/privacy",
  instagram: { handle: "wondermayank", url: "https://www.instagram.com/wondermayank" },
  /** Colour of the loading screen only. Everything else uses the clay palette. */
  loaderBrand: "#E11D48",
  version: "1.0.0",
};

/** Base path the site is served under. Empty on a subdomain (Vercel, Cloudflare Pages). */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** URL for a static file in public/ (plain <a href> doesn't get the base path automatically). */
export const asset = (p: string) => `${basePath}${p.startsWith("/") ? p : `/${p}`}`;

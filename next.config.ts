import type { NextConfig } from "next";

/**
 * Wonder Recordings is a fully client-side app, built as a static site (`out/`) that
 * any static host can serve (Vercel, Cloudflare Pages, Netlify, GitHub Pages…).
 *
 * It lives at the root of recordings.wondermayank.in, so no base path is needed.
 * BASE_PATH is only for hosting under a sub-path, e.g. BASE_PATH=/recordings.
 */
const basePath = (process.env.BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

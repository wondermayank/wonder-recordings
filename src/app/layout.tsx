import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { AppShell } from "@/components/app-shell";
import { Loader } from "@/components/loader";
import { asset, site } from "@/config/site";
import "./globals.css";

// Inter is bundled in the repo (variable font) and self-hosted by next/font:
// no runtime requests to Google, and the build works offline.
const inter = localFont({
  variable: "--font-inter",
  display: "swap",
  src: [
    { path: "./fonts/Inter-latin.woff2", weight: "100 900", style: "normal" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Free screen recorder by ${site.by}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: "wondermayank", url: site.home }],
  creator: "wondermayank",
  alternates: { canonical: "/" },
  keywords: ["screen recorder", "free screen recorder", "video editor", "screenshot editor", "record screen online", "wondermayank"],
  icons: { icon: asset("/favicon.svg"), apple: asset("/favicon.svg") },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | Free screen recorder by ${site.by}`,
    description: site.description,
    url: site.url,
    locale: "en_IN",
  },
  twitter: { card: "summary", title: `${site.name} by ${site.by}`, description: site.description },
  other: { "color-scheme": "light", "supported-color-schemes": "light", darkreader: "lock" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

/**
 * Privacy, enforced by the browser: the app may only load its own files and may
 * not send requests anywhere else (connect-src 'self'). Recordings are blob:/
 * mediastream: URLs. Inline scripts/styles are needed by the static export.
 * Production only: the dev server needs eval for hot reload.
 */
export const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "media-src 'self' blob: mediastream:",
  "font-src 'self'",
  "connect-src 'self' blob: data:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join("; ");

/* Theme is only ever 'light' or 'dark'. It comes from the saved choice, never from the phone or system setting. */
const THEME_INIT = `(function(){var t='light';try{var s=localStorage.getItem('theme');if(s==='dark'||s==='light')t=s;}catch(e){}
document.documentElement.setAttribute('data-theme',t);
var m=document.getElementById('metaTheme');if(m)m.setAttribute('content',t==='dark'?'#9A7AFB':'#573AFC');
var c=document.getElementById('metaScheme');if(c)c.setAttribute('content',t);})();`;

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  url: site.url,
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Any (modern browser)",
  description: site.description,
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  author: { "@type": "Person", name: "wondermayank", url: site.home },
};

// Explicit props (not Next's generated `LayoutProps`), so `tsc` works on a fresh checkout before any build.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} h-full antialiased`} data-theme="light" suppressHydrationWarning>
      <head>
        {process.env.NODE_ENV === "production" && <meta httpEquiv="Content-Security-Policy" content={CSP} />}
        <meta name="theme-color" id="metaTheme" content="#573AFC" />
        <meta name="color-scheme" id="metaScheme" content="light" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      </head>
      <body className="min-h-full">
        <Loader />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

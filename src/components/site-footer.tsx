import Link from "next/link";
import { asset, site } from "@/config/site";
import { FOOTER_SPRITE } from "./footer-sprite";

const SOCIAL: Array<{ label: string; icon: string; wm: string }> = [
  { label: "Instagram", icon: "i-instagram", wm: "https://www.instagram.com/wondermayank" },
  { label: "YouTube", icon: "i-youtube", wm: "https://www.youtube.com/@wondermayank" },
  { label: "X", icon: "i-x", wm: "https://x.com/wondermayankx" },
  { label: "Reddit", icon: "i-reddit", wm: "https://www.reddit.com/user/wondermayankx" },
  { label: "Telegram", icon: "i-telegram", wm: "https://t.me/wondermayank" },
];

const APP_LINKS = [
  { href: "/record", label: "Record screen" },
  { href: "/recordings", label: "My recordings" },
  { href: "/screenshots", label: "Screenshots" },
  { href: "/faq", label: "FAQ" },
  { href: "/help", label: "Help" },
] as const;

const SUPPORT_LINKS = [
  { href: "https://wondermayank.in/faq", label: "FAQ", aria: "Wondermayank FAQ" },
  { href: "https://wondermayank.in/mail", label: "Mail", aria: "Email Wondermayank" },
  { href: site.contact, label: "Contact" },
  { href: "https://wondermayank.in/copyright", label: "Copyright" },
  { href: "https://wondermayank.in/legal", label: "Legal" },
] as const;

const MAIN_LINKS = [
  { href: "https://make.wondermayank.in/", label: "Vibecoding" },
  { href: "https://project.wondermayank.in/", label: "Useful Projects" },
  { href: "https://wondermayank.in/", label: "Portfolio" },
  { href: "https://wondermayank.in/about", label: "About" },
  { href: "https://wondermayank.in/new", label: "New" },
] as const;

const LEGAL_LINKS = [
  { href: "https://wondermayank.in/cookies", label: "Cookies" },
  { href: site.terms, label: "Terms" },
  { href: site.privacy, label: "Privacy" },
  { href: "https://wondermayank.in/disclaimer", label: "Disclaimer" },
  { href: asset("/LICENSE.txt"), label: "Licence" },
] as const;

/** The shared WonderMayank footer, with this project's own links. Same on every page. */
export function SiteFooter() {
  return (
    <footer className="wmf" data-testid="site-footer">
      <div aria-hidden="true" dangerouslySetInnerHTML={{ __html: FOOTER_SPRITE }} />
      <div className="wmf-wrap">
        <div className="wmf-grid">
          <div className="wmf-brand-col">
            <a aria-label="WonderMayank home" className="wmf-brand" href={site.home}>
              <span className="wmf-mark">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" decoding="async" height={36} width={36} src={asset("/favicon.svg")} />
              </span>
              <span className="wmf-brand-text">
                <span className="wmf-brand-name">
                  Wonder <span className="wmf-accent">Recordings</span>
                </span>
                <span className="wmf-brand-by">by {site.by}</span>
              </span>
            </a>
            <p className="wmf-desc">
              Free screen recorder, video editor and screenshot editor. Everything runs in your browser and your recordings never leave your device.
            </p>
            <div className="wmf-social">
              <div>
                <div className="wmf-social-label">Wondermayank</div>
                <div className="wmf-social-row">
                  {SOCIAL.map((s) => (
                    <a
                      key={s.label}
                      aria-label={`Wondermayank on ${s.label}`}
                      className="wmf-social-btn"
                      href={s.wm}
                      rel="noopener noreferrer"
                      target="_blank"
                      title={s.label}
                    >
                      <svg aria-hidden="true">
                        <use href={`#${s.icon}`} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <nav aria-label="Wonder Recordings">
            <h2 className="wmf-title">Wonder Recordings</h2>
            <ul className="wmf-links">
              {APP_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Support">
            <h2 className="wmf-title">Support</h2>
            <ul className="wmf-links">
              {SUPPORT_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} aria-label={"aria" in l ? l.aria : undefined}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="wondermayank">
            <h2 className="wmf-title">wondermayank</h2>
            <ul className="wmf-links">
              {MAIN_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <div className="wmf-bottom">
        <div className="wmf-wrap wmf-bottom-inner">
          <div className="wmf-copy">&copy; 2026 WonderMayank. All rights reserved.</div>
          <nav aria-label="Legal" className="wmf-legal">
            {LEGAL_LINKS.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

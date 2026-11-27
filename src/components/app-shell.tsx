"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { CircleHelp, Film, Home, Image as ImageIcon, Video } from "lucide-react";
import { asset, site } from "@/config/site";
import { SiteFooter } from "./site-footer";
import { TourHost, startTour } from "./tour";

/** Dock = the only app navigation (no sidebar, on any screen size). */
const DOCK = [
  { href: "/", label: "Home", icon: Home },
  { href: "/record", label: "Record", icon: Video },
  { href: "/recordings", label: "Recordings", icon: Film },
  { href: "/screenshots", label: "Screenshots", icon: ImageIcon },
  { href: "/help", label: "Help", icon: CircleHelp },
] as const;

const HEADER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/record", label: "Record" },
  { href: "/recordings", label: "Recordings" },
  { href: "/faq", label: "FAQ" },
] as const;

const MENU_LINKS = [
  { href: "/", label: "Home" },
  { href: "/faq", label: "FAQ" },
  { href: "/help", label: "Help" },
] as const;

type Vt = { ready: Promise<void>; finished: Promise<void> };
type DocWithVt = Document & { startViewTransition?: (cb: () => void) => Vt };

function applyTheme(next: "light" | "dark") {
  const de = document.documentElement;
  de.setAttribute("data-theme", next);
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* storage can be blocked; the choice then lasts for this visit only */
  }
  document.getElementById("metaTheme")?.setAttribute("content", next === "dark" ? "#9A7AFB" : "#573AFC");
  document.getElementById("metaScheme")?.setAttribute("content", next);
}

function toggleTheme(button: HTMLElement) {
  const de = document.documentElement;
  const next = de.getAttribute("data-theme") === "dark" ? "light" : "dark";
  const doc = document as DocWithVt;
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (!doc.startViewTransition || reduce) {
    applyTheme(next);
    return;
  }
  const r = button.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  de.classList.add("theme-swap");
  const vt = doc.startViewTransition(() => applyTheme(next));
  vt.ready.then(() => {
    de.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
  const done = () => de.classList.remove("theme-swap");
  vt.finished.then(done, done);
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="brand" aria-label={`${site.name} by ${site.by}`}>
      <span className="brand-mark">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/favicon.svg")} alt="" width={32} height={32} />
      </span>
      {!compact && (
        <span className="brand-text">
          <span className="brand-name">
            Wonder <span className="brand-accent">Recordings</span>
          </span>
          <span className="brand-by">by {site.by}</span>
        </span>
      )}
    </Link>
  );
}

function Header({ hidden }: { hidden: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <>
      <header className={`nav${hidden && !open ? " up" : ""}`}>
        <div className="wrap">
          <Logo />
          <nav aria-label="Main navigation" className="nav-links">
            {HEADER_LINKS.map((l) => (
              <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="nav-right">
            <a aria-label="Request file" className="nav-request" href={site.contact} rel="noopener noreferrer" target="_blank">
              <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
                <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                <path d="M14 3v5h5" />
                <path d="M12 12v6M9 15h6" />
              </svg>
              <span className="nav-request-text">Request file</span>
            </a>
            <button aria-label="Toggle dark mode" className="theme-btn" id="themeBtn" type="button" onClick={(e) => toggleTheme(e.currentTarget)}>
              <svg fill="none" id="themeIconSun" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 2.5v2.4M12 19.1v2.4" />
                <path d="M4.2 4.2l1.7 1.7M18.1 18.1l1.7 1.7" />
                <path d="M2.5 12h2.4M19.1 12h2.4" />
                <path d="M4.2 19.8l1.7-1.7M18.1 5.9l1.7-1.7" />
              </svg>
              <svg fill="none" id="themeIconMoon" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" />
              </svg>
            </button>
            <button aria-expanded={open} aria-controls="mobileMenu" aria-label="Menu" className="ham-btn" id="hamBtn" type="button" onClick={() => setOpen((o) => !o)}>
              <svg aria-hidden="true" className="ham-icon" fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeWidth="2" viewBox="0 0 24 24" width="20">
                <path className="ham-top" d="M3 6h18" />
                <path className="ham-mid" d="M3 12h18" />
                <path className="ham-bot" d="M3 18h18" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <div className={`mobile-menu${open ? " open" : ""}`} id="mobileMenu">
        {MENU_LINKS.map((l) => (
          <Link key={l.href} href={l.href} className={isActive(l.href) ? "active" : undefined} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <button type="button" onClick={() => (setOpen(false), startTour())}>
          Take a tour
        </button>
        <a href={site.home} rel="noopener noreferrer" onClick={() => setOpen(false)}>
          wondermayank.in
        </a>
        <a href={site.contact} rel="noopener noreferrer" target="_blank" onClick={() => setOpen(false)}>
          Contact
        </a>
      </div>
    </>
  );
}

function Dock({ hidden }: { hidden: boolean }) {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);
  const [dx, setDx] = useState<number | null>(null);
  const [animate, setAnimate] = useState(false);
  const isActive = useCallback((href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)), [pathname]);
  const activeIndex = DOCK.findIndex((d) => isActive(d.href));

  // Slide the highlight under the current page's button.
  useEffect(() => {
    const place = () => {
      const bar = barRef.current;
      const btn = activeIndex >= 0 ? (bar?.querySelectorAll<HTMLElement>(".dock-btn")[activeIndex] ?? null) : null;
      setDx(btn ? btn.offsetLeft : null);
    };
    place();
    const raf = requestAnimationFrame(() => setAnimate(true));
    window.addEventListener("resize", place);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", place);
    };
  }, [activeIndex]);

  return (
    <nav className={`dock${hidden ? " hide" : ""}`} aria-label="Quick tools">
      <div className="dock-bar" ref={barRef}>
        <span
          className={`dock-indicator${animate ? "" : " no-anim"}`}
          style={{ "--dx": `${dx ?? 0}px`, opacity: dx === null ? 0 : 1 } as CSSProperties}
          aria-hidden="true"
        />
        {DOCK.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className="dock-btn" data-label={label} aria-label={label} aria-current={isActive(href) ? "page" : undefined}>
            <Icon aria-hidden="true" />
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  // Header and dock slide away when scrolling down and come back when scrolling up.
  useEffect(() => {
    lastY.current = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY.current;
        if (y < 80) setHidden(false);
        else if (delta > 8) setHidden(true);
        else if (delta < -8) setHidden(false);
        if (Math.abs(delta) > 8) lastY.current = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The editors are full-screen workspaces with their own toolbar.
  if (pathname.startsWith("/editor") || pathname.startsWith("/screenshots/edit")) return <>{children}</>;

  return (
    <>
      <Header hidden={hidden} />
      <main className="app-main" id="top">
        {children}
      </main>
      <SiteFooter />
      <Dock hidden={hidden} />
      <TourHost />
    </>
  );
}

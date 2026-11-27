"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import "intro.js/introjs.css";
import "../app/tour.css";

type Step = { element?: string; title: string; intro: string };

/** Guided tours, one per page. Steps whose element isn't on screen are skipped. */
const TOURS: Record<string, Step[]> = {
  "/": [
    { title: "Welcome to Wonder Recordings 👋", intro: "A free screen recorder and editor. This 30-second tour shows you around. Nothing here is uploaded: everything stays on your device." },
    { element: '[data-tour="new"]', title: "Start here", intro: "Press <b>New recording</b> to capture your screen, a window or a browser tab, with your camera and microphone if you like." },
    { element: '[data-tour="steps"]', title: "Three simple steps", intro: "Record, edit (trim, zoom, add a webcam layout) and export as MP4, WebM or GIF." },
    { element: '[data-tour="tools"]', title: "Quick tools", intro: "Jump straight to recording, editing a saved recording, or annotating a screenshot." },
    { element: '[data-tour="recent"]', title: "Your recordings", intro: "Recent recordings appear here. They are saved in this browser only, so download anything you want to keep." },
    { element: ".dock-bar", title: "The dock", intro: "This is your navigation: Home, Record, Recordings, Screenshots and Help. It hides while you scroll down and comes back when you scroll up." },
    { element: "#themeBtn", title: "Light or dark", intro: "Switch the theme any time. We remember your choice." },
    { element: ".nav-request", title: "Need something?", intro: "Use <b>Request file</b> to ask for a feature, a tool or a file." },
    { title: "You're all set 🎉", intro: "Press <b>New recording</b> to begin. You can replay this tour any time from the menu (top right) or the Help page." },
  ],
  "/record": [
    { element: '[data-tour="source"]', title: "1. Pick what to record", intro: "Choose your whole screen, one window or one browser tab. Your browser will ask you to confirm before anything is captured." },
    { element: '[data-tour="inputs"]', title: "2. Add camera and sound", intro: "Turn on your webcam, microphone and system audio. Everything is optional." },
    { element: '[data-tour="start"]', title: "3. Press start", intro: "A short countdown runs, then recording begins. You can pause, stop and take screenshots from the controls or a floating pop-out." },
  ],
  "/recordings": [
    { element: '[data-tour="search"]', title: "Find a recording", intro: "Search by name and sort by newest, oldest, name or size." },
    { element: '[data-tour="import"]', title: "Bring your own", intro: "Import an existing video, or open a project file to continue an edit from another computer." },
    { element: '[data-tour="grid"]', title: "Open to edit", intro: "Click any recording to preview it, then edit and export." },
  ],
  "/screenshots": [
    { element: '[data-testid="drop-zone"]', title: "Add an image", intro: "Drop an image, paste one with <b>Ctrl+V</b>, import a file or capture your screen. Then annotate, blur, frame and export." },
  ],
};

export const TOUR_EVENT = "wr:start-tour";
const SEEN_KEY = "wr-tour-home-seen";

async function run(path: string, markSeen = false) {
  const defs = TOURS[path] ?? (path.startsWith("/recordings") ? TOURS["/recordings"] : undefined);
  if (!defs) return;
  const steps = defs.filter((s) => !s.element || document.querySelector(s.element));
  if (steps.length === 0) return;
  const { default: introJs } = await import("intro.js");
  const finish = () => {
    if (!markSeen) return;
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* storage blocked: the tour may show again next visit */
    }
  };
  introJs
    .tour()
    .setOptions({
      steps: steps.map((s) => ({ element: s.element ? (document.querySelector(s.element) as HTMLElement) : undefined, title: s.title, intro: s.intro })),
      tooltipClass: "wr-tour",
      showBullets: false,
      showProgress: true,
      exitOnOverlayClick: false,
      scrollToElement: true,
      scrollPadding: 120,
      nextLabel: "Next",
      prevLabel: "Back",
      doneLabel: "Done",
      skipLabel: "×",
      disableInteraction: true,
    })
    .oncomplete(finish)
    .onexit(finish)
    .start();
}

/** Starts the home tour once for first-time visitors, and listens for "Take a tour" buttons. */
export function TourHost() {
  const pathname = usePathname();

  useEffect(() => {
    const onStart = () => void run(window.location.pathname.replace(/\/$/, "") || "/");
    window.addEventListener(TOUR_EVENT, onStart);
    return () => window.removeEventListener(TOUR_EVENT, onStart);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    let seen = false;
    try {
      seen = localStorage.getItem(SEEN_KEY) === "1";
    } catch {
      seen = true; // can't remember it, so don't nag
    }
    // Never auto-start for automated browsers (tests) or people who asked for reduced motion.
    if (seen || navigator.webdriver || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => void run("/", true), 1400);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return null;
}

export function startTour() {
  window.dispatchEvent(new Event(TOUR_EVENT));
}

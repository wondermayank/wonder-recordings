import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Answers about ${site.name}: is it free, where recordings are stored, zoom, webcam layouts, browsers, export formats and moving projects.`,
  alternates: { canonical: "/faq" },
};

const FAQ: Array<{ q: string; text: string; a: React.ReactNode }> = [
  {
    q: `Is ${site.name} really free?`,
    text: "Yes. No trial, no watermark, no account and no paid tier.",
    a: <>Yes. No trial, no watermark, no account and no paid tier.</>,
  },
  {
    q: "Are my recordings uploaded anywhere?",
    text: "No. Recording, editing and exporting happen in your browser, and recordings are stored on your device only. Nothing is sent to a server.",
    a: (
      <>
        No. Recording, editing and exporting happen in your browser, and recordings are stored on your device only. Nothing is sent to a
        server. A strict browser security policy also blocks the app from talking to any other website. The{" "}
        <Link href="/help">Help</Link> page explains each permission.
      </>
    ),
  },
  {
    q: "Do I need to install anything?",
    text: "No. Open the site in Chrome or Edge and press Record. When you stop, the editor opens so you can trim, zoom, frame and export.",
    a: <>No. Open the site in Chrome or Edge and press Record. When you stop, the editor opens so you can trim, zoom, frame and export.</>,
  },
  {
    q: "How do I zoom in?",
    text: "Zooms are manual. In the editor, move the playhead and press Z, then set the zoom amount and position with sliders. Drag the zoom on the timeline to move it or change its length.",
    a: (
      <>
        Zooms are manual. In the editor, move the playhead and press <b>Z</b> (or <b>Zoom › Add zoom at playhead</b>). Then set the zoom
        amount and its horizontal and vertical position with sliders, or click the preview to centre it. Drag the zoom on the timeline to
        move it or change how long it lasts. Each zoom holds a steady view.
      </>
    ),
  },
  {
    q: "Can I switch between the webcam and the screen, like a multicam edit?",
    text: "Yes, if you recorded with the webcam on. In Layout, pick Screen + webcam, Full webcam or Screen only at any point.",
    a: (
      <>
        Yes, if you recorded with the webcam on. In <b>Layout</b>, pick <b>Screen + webcam</b>, <b>Full webcam</b> or <b>Screen only</b> at
        any point (or press 1, 2 or 3). The layout lane on the timeline shows each part, and the export follows it.
      </>
    ),
  },
  {
    q: "Can I change the screen's and webcam's size, position and shape?",
    text: "Yes. Screen has size, position, opacity, rotation and corner curve. Webcam adds its own shape, border, shadow and mirror.",
    a: (
      <>
        Yes. <b>Screen</b> has size, position, opacity, rotation and corner curve. <b>Webcam</b> has its own shape (circle, rounded,
        rectangle), size, position, opacity, rotation, corner curve, border, shadow and mirror.
      </>
    ),
  },
  {
    q: "Which browsers work?",
    text: "Chrome and Edge (version 116 or later) support everything. Firefox and Safari can record the screen with fewer options. Phones and tablets cannot record the screen from a browser.",
    a: (
      <>
        Chrome and Edge (version 116 or later) support everything. Firefox and Safari can record the screen with fewer options. Phones and
        tablets can&apos;t record the screen from a browser. Details are on the <Link href="/help">Help</Link> page.
      </>
    ),
  },
  {
    q: "Why can't I record system audio?",
    text: "Browsers only share audio from a browser tab, or from the whole screen on Windows and ChromeOS. They cannot capture audio from a single application window.",
    a: (
      <>
        Browsers only share audio from a browser tab, or from the whole screen on Windows and ChromeOS. They can&apos;t capture audio from a
        single application window.
      </>
    ),
  },
  {
    q: "What formats can I export?",
    text: "MP4 and WebM video, animated GIF, plus PNG, JPG and WebP for screenshots. Exports are made on your device.",
    a: <>MP4 and WebM video, animated GIF (choose size, frame rate and looping), plus PNG, JPG and WebP for screenshots. Exports are made on your device.</>,
  },
  {
    q: "Can I add music or my logo?",
    text: "Yes. Add an audio file for music or a voice-over, and add an image annotation for a logo or sticker. Both stay on your device.",
    a: (
      <>
        Yes. In the editor, <b>Audio › Add audio file</b> lays music or a voice-over under the video (with volume and repeat), and{" "}
        <b>Annotations › Image</b> puts a logo or sticker on it. Both stay on your device.
      </>
    ),
  },
  {
    q: "Can I move a project to another computer?",
    text: "Yes. Save project file downloads one .wonderrec file with the recording and all your edits. Open it from the Recordings page on any computer.",
    a: (
      <>
        Yes. In the editor, <b>Save project file</b> downloads one <code>.wonderrec</code> file with the recording and all your edits. Use{" "}
        <b>Open project file</b> on the Recordings page to continue anywhere. You can also import an existing MP4 or WebM video to edit it.
      </>
    ),
  },
  {
    q: "What happens if my browser crashes while recording?",
    text: `Recordings are saved every second while you record. Reopen ${site.name} and the home page offers to recover what was saved.`,
    a: (
      <>
        Recordings are saved every second while you record. Reopen {site.name} and the home page offers to recover what was saved.
      </>
    ),
  },
  {
    q: "Where are my recordings stored, and how much space do they use?",
    text: "In your browser's storage for this site, on this device only. They do not sync between browsers or devices, and clearing site data deletes them.",
    a: (
      <>
        In your browser&apos;s storage for this site, on this device only. They don&apos;t sync between browsers or devices. Clearing this
        site&apos;s data deletes them, so download anything you want to keep.
      </>
    ),
  },
  {
    q: `Who makes ${site.name}?`,
    text: "Wonder Recordings is part of the free tools and projects on wondermayank.in, made by wondermayank.",
    a: (
      <>
        {site.name} is part of the free tools and projects on{" "}
        <a href={site.home} rel="noopener noreferrer">
          wondermayank.in
        </a>
        , made by wondermayank. See the <a href="/LICENSE.txt">licence</a>.
      </>
    ),
  },
  {
    q: "I found a bug or have an idea. Where do I tell you?",
    text: "Send it through the contact page on wondermayank.in.",
    a: (
      <>
        Send it through the{" "}
        <a href={site.contact} target="_blank" rel="noopener noreferrer">
          contact page
        </a>{" "}
        on wondermayank.in, or message wondermayank on{" "}
        <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        .
      </>
    ),
  },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(({ q, text }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text } })),
};

export default function FaqPage() {
  return (
    <div className="page-wrap">
      <header className="mx-auto mb-10 max-w-[760px] text-center">
        <h1 className="page-title">
          Frequently asked <span className="accent">questions</span>
        </h1>
        <p className="page-sub mx-auto">Quick answers about recording, zoom, privacy and browsers.</p>
      </header>
      <div className="faq-list">
        {FAQ.map(({ q, a }) => (
          <details key={q} className="faq-item">
            <summary>
              {q}
              <span className="faq-chev" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }} />
    </div>
  );
}

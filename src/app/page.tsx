import Link from "next/link";
import {
  Camera,
  Crop,
  Download,
  HardDrive,
  Image as ImageIcon,
  Lock,
  Monitor,
  Pencil,
  Plus,
  Scissors,
  ShieldCheck,
  Video,
  ZoomIn,
} from "lucide-react";
import { RecordingsGrid } from "@/components/recordings-grid";
import { RecoveryBanner } from "@/components/recovery-banner";
import { SupportBanner } from "@/components/support-banner";
import { TourButton } from "@/components/tour-button";

const STEPS = [
  { n: 1, icon: Monitor, title: "Record", text: "Pick your screen, a window or a tab. Add your webcam and microphone if you want." },
  { n: 2, icon: Scissors, title: "Edit", text: "Trim mistakes, add zooms, switch webcam layouts and pick a background." },
  { n: 3, icon: Download, title: "Export", text: "Download an MP4, WebM or GIF. It is made on your device, so it is private and fast." },
];

const FEATURES = [
  { icon: Camera, title: "Webcam layouts", text: "Screen + webcam, full webcam or screen only, switchable at any moment." },
  { icon: ZoomIn, title: "Smooth zoom", text: "Zoom into the important part of your screen, with an exact position." },
  { icon: Scissors, title: "Trim & cut", text: "Remove mistakes and pauses, change speed, and keep only the good part." },
  { icon: Pencil, title: "Annotations", text: "Add text, arrows, shapes, blur and your own logo to videos and screenshots." },
  { icon: Crop, title: "Backgrounds & frames", text: "Round the corners, add shadows and gradient backgrounds in one click." },
  { icon: HardDrive, title: "Crash-safe", text: "Recordings save every second, so a closed tab never loses your work." },
];

const QUICK_FAQ = [
  { q: "Is it really free?", a: "Yes. No account, no watermark, no time limit and no paid plan." },
  { q: "Where do my recordings go?", a: "Nowhere. They are saved in this browser on this device. Nothing is uploaded." },
  { q: "Which browser should I use?", a: "The latest desktop Chrome or Edge gives you every feature." },
];

export default function Dashboard() {
  return (
    <div className="page-wrap space-y-16">
      <div className="space-y-4 empty:hidden">
        <SupportBanner />
        <RecoveryBanner />
      </div>

      <section className="hero-clay rounded-card bg-surface p-7 shadow-card sm:p-14" aria-labelledby="hero-title">
        <span className="blob blob-a" aria-hidden="true" />
        <span className="blob blob-b" aria-hidden="true" />
        <div className="max-w-2xl">
          <span className="badge badge-primary">Free · No sign-up · Private</span>
          <h1 id="hero-title" className="page-title mt-4 !text-[clamp(32px,5.5vw,52px)]">
            Record your screen, edit it, and <span className="accent">share it in minutes</span>
          </h1>
          <p className="page-sub !max-w-xl">
            Wonder Recordings is a free screen recorder and video editor that works right in your browser. Your videos are processed and saved on your own device, never uploaded.
          </p>
          <div className="btn-row mt-8" data-tour="new">
            <Link href="/record" className="btn btn-primary btn-lg">
              <Plus /> New recording
            </Link>
            <TourButton />
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-body">
            <li className="flex items-center gap-2">
              <Lock className="size-4 text-primary" /> Stays on this device
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-primary" /> No account or tracking
            </li>
            <li className="flex items-center gap-2">
              <Video className="size-4 text-primary" /> MP4, WebM &amp; GIF
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="how-title" data-tour="steps">
        <h2 id="how-title" className="section-title">
          How it works
        </h2>
        <p className="section-sub">Three steps from idea to finished video.</p>
        <ol className="mt-6 grid gap-5 md:grid-cols-3">
          {STEPS.map(({ n, icon: Icon, title, text }) => (
            <li key={n} className="card">
              <span className="card-ico">
                <Icon />
              </span>
              <h3>
                <span className="text-primary">{n}.</span> {title}
              </h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="tools-title" data-tour="tools">
        <h2 id="tools-title" className="section-title">
          Quick tools
        </h2>
        <p className="section-sub">Start a new project or pick up where you left off.</p>
        <div className="bento mt-6">
          <Link href="/record" className="card transition-transform hover:-translate-y-1">
            <span className="card-ico">
              <Video />
            </span>
            <h3>Record screen</h3>
            <p>Screen, window or tab, with camera and audio. Pause, resume and stop from a floating pop-out.</p>
          </Link>
          <Link href="/recordings" className="card transition-transform hover:-translate-y-1">
            <span className="card-ico">
              <Scissors />
            </span>
            <h3>Edit video</h3>
            <p>Trim, cut, crop, zoom and export a recording.</p>
          </Link>
          <Link href="/screenshots" className="card transition-transform hover:-translate-y-1">
            <span className="card-ico">
              <ImageIcon />
            </span>
            <h3>Edit screenshot</h3>
            <p>Annotate, blur, frame and beautify.</p>
          </Link>
        </div>
      </section>

      <section aria-labelledby="features-title">
        <h2 id="features-title" className="section-title">
          Everything you need to make a great video
        </h2>
        <p className="section-sub">Powerful editing, without installing anything.</p>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="card">
              <span className="card-ico">
                <Icon />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-card bg-primary-surface p-7 shadow-card sm:p-10" aria-labelledby="privacy-title">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-4">
            <Lock className="mt-1 size-7 shrink-0 text-primary" />
            <div>
              <h2 id="privacy-title" className="text-xl font-bold text-ink">
                Your recordings never leave your device
              </h2>
              <p className="mt-1 max-w-xl text-[15px] leading-relaxed text-body">
                Recording, editing and exporting all happen in your browser. We cannot see your screen, and the app is blocked from sending anything to other websites.
              </p>
            </div>
          </div>
          <Link href="/help" className="btn btn-secondary shrink-0">
            How privacy works
          </Link>
        </div>
      </section>

      <section aria-labelledby="recent-title" data-tour="recent">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 id="recent-title" className="section-title">
              Recent recordings
            </h2>
            <p className="section-sub">Saved in this browser only.</p>
          </div>
          <Link href="/recordings" className="link-more">
            View all
          </Link>
        </div>
        <RecordingsGrid limit={3} />
      </section>

      <section aria-labelledby="faq-title">
        <h2 id="faq-title" className="section-title">
          Quick answers
        </h2>
        <div className="faq-list mt-6">
          {QUICK_FAQ.map(({ q, a }) => (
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
        <p className="mt-5 text-center">
          <Link href="/faq" className="link-more">
            See all questions
          </Link>
        </p>
      </section>
    </div>
  );
}

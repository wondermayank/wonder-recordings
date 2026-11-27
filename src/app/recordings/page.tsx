import type { Metadata } from "next";
import { RecordingsGrid } from "@/components/recordings-grid";
import { RecoveryBanner } from "@/components/recovery-banner";
import { ImportButtons } from "@/components/import-buttons";
import { TourButton } from "@/components/tour-button";

export const metadata: Metadata = {
  title: "My recordings",
  description: "Your saved screen recordings. Preview, edit and export them. Everything is stored on this device only.",
  alternates: { canonical: "/recordings" },
};

export default function RecordingsPage() {
  return (
    <div className="page-wrap space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 className="page-title">
            My <span className="accent">recordings</span>
          </h1>
          <p className="page-sub">Saved in this browser on this device. Open one to preview, edit and export it. Clearing site data deletes them.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3" data-tour="import">
          <ImportButtons />
          <TourButton className="btn btn-secondary" />
        </div>
      </header>
      <RecoveryBanner />
      <RecordingsGrid toolbar />
    </div>
  );
}

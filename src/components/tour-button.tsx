"use client";

import { Sparkles } from "lucide-react";
import { startTour } from "./tour";

/** "Take a quick tour" button: replays the guided tour for the current page. */
export function TourButton({ className = "btn btn-secondary btn-lg" }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={startTour}>
      <Sparkles /> Take a quick tour
    </button>
  );
}

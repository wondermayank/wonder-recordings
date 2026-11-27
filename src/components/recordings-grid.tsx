"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Camera, Film, HardDrive, Mic, Search, Trash2, Volume2 } from "lucide-react";
import { formatBytes, formatDuration } from "@/engines/shared/format";
import type { RecordingMeta } from "@/engines/shared/types";
import { getStorageInfo, type StorageInfo } from "@/engines/storage/db";
import { useMediaUrl, useRecordings } from "@/hooks/use-recordings";
import { Card, Notice } from "./ui";

type Sort = "new" | "old" | "name" | "size";

export function RecordingsGrid({ limit, emptyCta = true, toolbar = false }: { limit?: number; emptyCta?: boolean; toolbar?: boolean }) {
  const { recordings, error, remove } = useRecordings();
  const [storage, setStorage] = useState<StorageInfo | null>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("new");

  useEffect(() => {
    void getStorageInfo().then(setStorage).catch(() => undefined);
  }, [recordings]);

  if (error) return <Notice tone="error" title="Couldn't load recordings">{error}</Notice>;
  if (!recordings) return <div className="h-40 animate-pulse rounded-card bg-surface" aria-label="Loading recordings" />;

  if (recordings.length === 0) {
    return (
      <Card className="flex flex-col items-center gap-2 px-6 py-14 text-center">
        <Film className="size-10 text-primary" />
        <p className="text-lg font-bold text-ink">No recordings yet</p>
        <p className="max-w-sm text-sm text-muted">Record your screen in a few clicks. Your recordings are saved in this browser, on this device only.</p>
        {emptyCta && (
          <Link href="/record" className="btn btn-primary mt-4">
            Make your first recording
          </Link>
        )}
      </Card>
    );
  }

  const q = query.trim().toLowerCase();
  const filtered = recordings.filter((r) => !q || r.name.toLowerCase().includes(q));
  const sorted = toolbar
    ? [...filtered].sort((a, b) =>
        sort === "name" ? a.name.localeCompare(b.name) : sort === "size" ? b.size - a.size : sort === "old" ? a.createdAt - b.createdAt : b.createdAt - a.createdAt,
      )
    : filtered;
  const shown = limit ? sorted.slice(0, limit) : sorted;
  return (
    <div className="space-y-5">
      {toolbar && (
        <div className="flex flex-wrap items-center gap-3" data-tour="search">
          <label className="relative min-w-[200px] flex-1">
            <span className="sr-only">Search recordings</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search recordings" className="text-input w-full !pl-11" />
          </label>
          <select aria-label="Sort recordings" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="select-pill">
            <option value="new">Newest first</option>
            <option value="old">Oldest first</option>
            <option value="name">Name A to Z</option>
            <option value="size">Largest first</option>
          </select>
          <span className="badge badge-primary">
            {recordings.length} recording{recordings.length === 1 ? "" : "s"}
          </span>
        </div>
      )}
      {shown.length === 0 && (
        <Card className="px-6 py-10 text-center text-sm text-muted">No recordings match “{query}”.</Card>
      )}
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3" data-tour={toolbar ? "grid" : undefined}>
        {shown.map((r) => (
          <RecordingCard
            key={r.id}
            recording={r}
            onDelete={async () => {
              if (window.confirm(`Delete "${r.name}"? This permanently removes it from this device.`)) await remove(r.id);
            }}
          />
        ))}
      </ul>
      {storage && (
        <p className="flex items-center gap-1.5 text-xs text-muted">
          <HardDrive className="size-3.5" />
          Using {formatBytes(storage.usage)} of {formatBytes(storage.quota)} available browser storage
          {storage.persisted ? " · protected from automatic clean-up" : ""}
        </p>
      )}
    </div>
  );
}

function RecordingCard({ recording: r, onDelete }: { recording: RecordingMeta; onDelete: () => void }) {
  const { url: thumb } = useMediaUrl(r.id, "thumb");
  const href = `/recordings/view?id=${encodeURIComponent(r.id)}`;
  return (
    <li className="group overflow-hidden rounded-card bg-surface shadow-card transition-all hover:-translate-y-1 hover:shadow-float">
      <Link href={href} className="block">
        <div className="relative aspect-video bg-subtle">
          {thumb ? (
            // eslint-disable-next-line @next/next/no-img-element -- local blob URL
            <img src={thumb} alt="" className="size-full object-cover" />
          ) : (
            <div className="grid size-full place-items-center text-faint">
              <Film className="size-8" />
            </div>
          )}
          <span className="absolute right-2 bottom-2 rounded-md bg-scrim px-1.5 py-0.5 text-xs font-medium text-white tabular-nums">
            {formatDuration(r.durationMs)}
          </span>
        </div>
      </Link>
      <div className="flex items-start gap-2 p-3">
        <Link href={href} className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{r.name}</p>
          <p className="mt-0.5 flex items-center gap-2 text-xs text-muted">
            <span>{formatBytes(r.size)}</span>
            {r.camera && <Camera className="size-3.5" aria-label="Includes webcam" />}
            {r.audio.mic && <Mic className="size-3.5" aria-label="Includes microphone" />}
            {r.audio.system && <Volume2 className="size-3.5" aria-label="Includes system audio" />}
          </p>
        </Link>
        <button
          type="button"
          onClick={onDelete}
          className="grid size-8 place-items-center rounded-chip text-faint hover:bg-danger-light hover:text-danger"
          aria-label={`Delete ${r.name}`}
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </li>
  );
}

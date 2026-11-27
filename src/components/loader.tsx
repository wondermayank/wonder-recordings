"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { site } from "@/config/site";

/** Project loading screen (brand colour on the mark and bar). Visible in the server HTML, hidden once the app has mounted. */
export function Loader() {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setHide(true), 200);
    const max = window.setTimeout(() => setHide(true), 1500);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(max);
    };
  }, []);
  return (
    <div id="loader" className={hide ? "hide" : undefined} aria-hidden="true">
      <div className="loader-main" style={{ "--loader-brand": site.loaderBrand } as CSSProperties}>
        <div className="loader-card">
          <span className="loader-mark">W</span>
          <span className="loader-name">
            {site.name}
            <small>by {site.by}</small>
          </span>
        </div>
        <div className="loader-bar">
          <i />
        </div>
      </div>
    </div>
  );
}

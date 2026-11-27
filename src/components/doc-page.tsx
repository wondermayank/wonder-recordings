import type { ReactNode } from "react";

/** Layout for plain text pages (FAQ). */
export function DocPage({ title, intro, children }: { title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <article className="page-wrap page-narrow">
      <header className="mb-8">
        <h1 className="page-title">{title}</h1>
        {intro && <p className="page-sub">{intro}</p>}
      </header>
      <div className="prose-clay">{children}</div>
    </article>
  );
}

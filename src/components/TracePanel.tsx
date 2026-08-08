import Link from "next/link";
import type { ReturnField } from "@/lib/types";

export function TracePanel({ field }: { field: ReturnField | null }) {
  if (!field) {
    return (
      <aside className="trace-panel empty">
        <p className="eyebrow">Source trace</p>
        <h3>Select a return field</h3>
        <p className="muted">
          Every number links to a document page, excerpt, and any transformation applied.
        </p>
      </aside>
    );
  }

  const source = field.source;

  return (
    <aside className="trace-panel">
      <p className="eyebrow">Source trace</p>
      <h3>{field.label}</h3>
      <p className="trace-value">{field.value}</p>

      {source ? (
        <div className="trace-stack">
          <div className="trace-card">
            <span className="eyebrow">Document</span>
            <Link href={`/firm/inventory?focus=${source.documentId}`}>{source.documentName}</Link>
            <p>
              Page {source.page} · {source.section}
            </p>
          </div>
          <div className="doc-preview" aria-hidden>
            <div className="doc-page">
              <span>Simulated page {source.page}</span>
              <mark>{source.excerpt}</mark>
              <p>{source.section}</p>
            </div>
          </div>
          {source.transformation ? (
            <div className="trace-card">
              <span className="eyebrow">Transformation</span>
              <p>{source.transformation}</p>
            </div>
          ) : null}
        </div>
      ) : (
        <p className="muted">No source document linked to this preview field.</p>
      )}
    </aside>
  );
}

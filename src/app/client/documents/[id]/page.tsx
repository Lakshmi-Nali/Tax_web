"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { documents, tasks, threads } from "@/data/mock";

export default function ClientDocumentDetailPage() {
  const params = useParams<{ id: string }>();
  const doc = documents.find((d) => d.id === params.id) ?? documents[0];
  const relatedTask = tasks.find((t) => t.documentId === doc.id);
  const relatedThread = threads.find((t) => t.documentId === doc.id || t.id === doc.linkedThreadId);

  return (
    <AppShell
      title={doc.name}
      subtitle="Move between document, task, and message without losing your place."
      trail={[
        { label: "Home", href: "/client" },
        { label: "Documents", href: "/client/documents" },
        { label: doc.name },
      ]}
    >
      <div className="grid-2">
        <section className="panel">
          <p className="eyebrow">Document preview</p>
          <div className="doc-preview" style={{ marginTop: "0.75rem" }}>
            <div className="doc-page">
              <span>
                Simulated {doc.type} · page 1 of {doc.pages}
              </span>
              <mark>{doc.type === "W-2" ? "148420.00" : "Awaiting upload / parse"}</mark>
              <p>Hardcoded preview — no real OCR in this prototype.</p>
            </div>
          </div>
          <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            <button type="button" className="btn primary">
              Replace file
            </button>
            <button type="button" className="btn ghost">
              Mark as uploaded
            </button>
          </div>
        </section>

        <aside className="panel stack">
          <div>
            <p className="eyebrow">Connected context</p>
            <h2 style={{ fontSize: "1.3rem" }}>Why you are here</h2>
          </div>
          {relatedTask ? (
            <div className="trace-card">
              <strong>Open task</strong>
              <p style={{ margin: "0.35rem 0" }}>{relatedTask.title}</p>
              <p className="muted">{relatedTask.description}</p>
            </div>
          ) : null}
          {relatedThread ? (
            <div className="trace-card">
              <strong>Linked conversation</strong>
              <p style={{ margin: "0.35rem 0" }}>{relatedThread.subject}</p>
              <Link href="/client/messages">Continue thread</Link>
            </div>
          ) : null}
          <div className="trace-card">
            <strong>Return</strong>
            <p style={{ margin: "0.35rem 0" }}>{doc.linkedReturnId}</p>
            <Link href="/client/status">View return status</Link>
          </div>
          <div className="trace-card">
            <strong>Return path</strong>
            <p className="muted" style={{ margin: "0.35rem 0 0" }}>
              Use the context trail above to jump back to Documents or Home without resetting
              workflow state.
            </p>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}

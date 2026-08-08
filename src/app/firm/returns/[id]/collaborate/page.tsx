"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { CollaborationThread } from "@/components/CollaborationThread";
import { returns, threads } from "@/data/mock";

export default function CollaboratePage() {
  const params = useParams<{ id: string }>();
  const taxReturn = returns.find((r) => r.id === params.id) ?? returns[0];
  const related = threads.filter((t) => t.returnId === taxReturn.id);

  return (
    <AppShell
      title="Collaboration"
      subtitle="Internal notes vs client-visible messages, tied to documents and outstanding requests."
      trail={[
        { label: "Dashboard", href: "/firm" },
        { label: taxReturn.clientName, href: `/firm/returns/${taxReturn.id}` },
        { label: "Collaboration" },
      ]}
    >
      <div style={{ marginBottom: "1rem" }}>
        <Link className="btn ghost" href={`/firm/returns/${taxReturn.id}`}>
          ← Back to return review
        </Link>
      </div>
      <div className="stack">
        {related.map((thread) => (
          <CollaborationThread key={thread.id} thread={thread} />
        ))}
      </div>
    </AppShell>
  );
}

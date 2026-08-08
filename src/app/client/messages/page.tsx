"use client";

import { AppShell } from "@/components/AppShell";
import { CollaborationThread } from "@/components/CollaborationThread";
import { threads } from "@/data/mock";

export default function ClientMessagesPage() {
  const clientThreads = threads.filter((t) => t.returnId === "ret-1000");

  return (
    <AppShell
      title="Messages"
      subtitle="Conversations stay attached to documents and open requests — not a generic inbox."
      trail={[{ label: "Home", href: "/client" }, { label: "Messages" }]}
    >
      <div className="stack">
        {clientThreads.map((thread) => (
          <CollaborationThread key={thread.id} thread={thread} />
        ))}
      </div>
    </AppShell>
  );
}

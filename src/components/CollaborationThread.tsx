"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Thread } from "@/lib/types";
import { useRole } from "@/components/RoleProvider";
import { isClientRole } from "@/lib/roles";

export function CollaborationThread({ thread }: { thread: Thread }) {
  const { role, personName } = useRole();
  const clientView = isClientRole(role);
  const [visibility, setVisibility] = useState<"client" | "internal">("client");
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState(thread.messages);

  const visibleMessages = useMemo(
    () => messages.filter((m) => (clientView ? m.visibility === "client" : true)),
    [messages, clientView],
  );

  return (
    <article className="thread">
      <header className="thread-head">
        <div>
          <p className="eyebrow">Issue-linked conversation</p>
          <h3>{thread.subject}</h3>
          <p className="muted">{thread.issue}</p>
        </div>
        <div className="thread-meta">
          <span>
            Next action: <strong>{thread.nextOwnerName}</strong> ({thread.nextOwner})
          </span>
          {thread.openRequest ? <span className="request-pill">{thread.openRequest}</span> : null}
          <div className="thread-links">
            {thread.documentId ? (
              <Link href={clientView ? `/client/documents/${thread.documentId}` : `/firm/inventory?focus=${thread.documentId}`}>
                Linked document
              </Link>
            ) : null}
            {thread.returnId ? (
              <Link href={clientView ? "/client/status" : `/firm/returns/${thread.returnId}`}>
                Linked return
              </Link>
            ) : null}
          </div>
        </div>
      </header>

      <ul className="message-list">
        {visibleMessages.map((m) => (
          <li key={m.id} className={`message ${m.visibility}`}>
            <div className="message-top">
              <strong>{m.authorName}</strong>
              <span>{new Date(m.createdAt).toLocaleString()}</span>
              <span className={`vis-tag ${m.visibility}`}>
                {m.visibility === "internal" ? "Internal firm note" : "Client-visible"}
              </span>
            </div>
            <p>{m.body}</p>
          </li>
        ))}
      </ul>

      <form
        className="composer"
        onSubmit={(e) => {
          e.preventDefault();
          if (!draft.trim()) return;
          setMessages((prev) => [
            ...prev,
            {
              id: `local-${Date.now()}`,
              authorId: "local",
              authorName: personName,
              body: draft.trim(),
              createdAt: new Date().toISOString(),
              visibility: clientView ? "client" : visibility,
            },
          ]);
          setDraft("");
        }}
      >
        {!clientView ? (
          <div className="vis-switch" role="group" aria-label="Message visibility">
            <button
              type="button"
              className={visibility === "client" ? "on" : ""}
              onClick={() => setVisibility("client")}
            >
              Client-visible
            </button>
            <button
              type="button"
              className={visibility === "internal" ? "on" : ""}
              onClick={() => setVisibility("internal")}
            >
              Internal note
            </button>
          </div>
        ) : null}
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={clientView ? "Reply to your CPA…" : "Ask, clarify, or request a document…"}
          rows={3}
        />
        <button type="submit" className="btn primary">
          Send
        </button>
      </form>
    </article>
  );
}

"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { documents } from "@/data/mock";
import { filterDocuments } from "@/lib/prioritize";

export default function ClientDocumentsPage() {
  const [query, setQuery] = useState("");
  const mine = useMemo(
    () => documents.filter((d) => d.linkedReturnId === "ret-1000").slice(0, 12),
    [],
  );
  const filtered = filterDocuments(mine, { query });

  return (
    <AppShell
      title="Your documents"
      subtitle="Upload and review only what belongs to your return."
      trail={[{ label: "Home", href: "/client" }, { label: "Documents" }]}
    >
      <div className="search-bar">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your documents…"
          aria-label="Search documents"
        />
      </div>
      <ul className="doc-list">
        {filtered.map((doc) => (
          <li key={doc.id}>
            <Link href={`/client/documents/${doc.id}`} className="doc-row" style={{ textDecoration: "none", color: "inherit" }}>
              <div>
                <strong>{doc.name}</strong>
                <p className="muted" style={{ margin: "0.2rem 0 0" }}>
                  {doc.type} · {doc.pages} page{doc.pages > 1 ? "s" : ""} · {doc.status.replaceAll("_", " ")}
                </p>
              </div>
              <span className={`pill ${doc.status === "needs_attention" ? "warn" : "ok"}`}>
                {doc.status.replaceAll("_", " ")}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}

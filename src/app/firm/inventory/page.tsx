"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { documents } from "@/data/mock";
import { filterDocuments } from "@/lib/prioritize";

function InventoryInner() {
  const searchParams = useSearchParams();
  const focus = searchParams.get("focus");
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");

  const types = useMemo(
    () => Array.from(new Set(documents.map((d) => d.type))).sort(),
    [],
  );

  const filtered = useMemo(
    () => filterDocuments(documents, { query, type, status }),
    [query, type, status],
  );

  const visible = filtered.slice(0, 80);

  return (
    <AppShell
      title="Document inventory"
      subtitle="Hundreds of mock documents — progressive disclosure via search, filters, and linked context."
      trail={[{ label: "Dashboard", href: "/firm" }, { label: "Inventory" }]}
    >
      <div className="filters">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, type, tag…"
          aria-label="Search inventory"
        />
        <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Filter type">
          <option value="all">All types</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter status">
          <option value="all">All statuses</option>
          <option value="received">Received</option>
          <option value="processing">Processing</option>
          <option value="needs_attention">Needs attention</option>
          <option value="verified">Verified</option>
        </select>
      </div>

      <p className="muted">
        {filtered.length} matches of {documents.length} documents · showing first {visible.length}
      </p>

      <ul className="doc-list">
        {visible.map((doc) => {
          const isFocus = focus === doc.id;
          return (
            <li key={doc.id}>
              <div
                className="doc-row"
                style={{
                  borderColor: isFocus ? "#0f766e" : undefined,
                  background: isFocus ? "#edf8f6" : undefined,
                }}
              >
                <div>
                  <strong>
                    {doc.name} {isFocus ? "· focused from return trace" : ""}
                  </strong>
                  <p className="muted" style={{ margin: "0.25rem 0 0" }}>
                    {doc.type} · {doc.status.replaceAll("_", " ")} · Return {doc.linkedReturnId}
                  </p>
                  <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.4rem", flexWrap: "wrap" }}>
                    {doc.linkedReturnId ? (
                      <Link href={`/firm/returns/${doc.linkedReturnId}`}>Open return</Link>
                    ) : null}
                    {doc.linkedThreadId ? (
                      <Link href={`/firm/returns/${doc.linkedReturnId}/collaborate`}>
                        Open thread
                      </Link>
                    ) : null}
                  </div>
                </div>
                <span className={`pill ${doc.status === "needs_attention" ? "warn" : "ok"}`}>
                  {doc.pages}p
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </AppShell>
  );
}

export default function InventoryPage() {
  return (
    <Suspense fallback={<div className="page-frame">Loading inventory…</div>}>
      <InventoryInner />
    </Suspense>
  );
}

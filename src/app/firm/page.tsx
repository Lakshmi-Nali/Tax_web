"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { useRole } from "@/components/RoleProvider";
import { returns, tasks } from "@/data/mock";
import { filterReturns, rankReturns } from "@/lib/prioritize";

export default function FirmDashboardPage() {
  const { role, personName } = useRole();
  const [query, setQuery] = useState("");
  const [phase, setPhase] = useState("all");
  const [owner, setOwner] = useState("all");
  const [mineOnly, setMineOnly] = useState(role === "preparer" || role === "seasonal");

  const ranked = useMemo(() => {
    const filtered = filterReturns(returns, {
      query,
      phase,
      owner,
      mineOnly,
      preparer: personName,
    });
    return rankReturns(filtered);
  }, [query, phase, owner, mineOnly, personName]);

  const top = ranked.slice(0, 12);
  const blocked = returns.filter((r) => r.blockers.length).length;
  const waitingClient = returns.filter((r) => r.nextOwner === "client").length;
  const myOpen = tasks.filter((t) => t.owner === "firm" && t.status === "open").length;

  return (
    <AppShell
      title={role === "reviewer" ? "Review queue" : "What should I work on right now?"}
      subtitle="Prioritized by blockers, phase urgency, and freshness — not vanity metrics."
      trail={[{ label: "Firm dashboard" }]}
    >
      <div className="grid-3" style={{ marginBottom: "1rem" }}>
        <div className="dash-card stat">
          <span className="eyebrow">Blocked returns</span>
          <strong>{blocked}</strong>
          <span className="muted">Need a document or answer</span>
        </div>
        <div className="dash-card stat">
          <span className="eyebrow">Waiting on clients</span>
          <strong>{waitingClient}</strong>
          <span className="muted">Next action outside the firm</span>
        </div>
        <div className="dash-card stat">
          <span className="eyebrow">Your open tasks</span>
          <strong>{myOpen}</strong>
          <span className="muted">Simulated firm assignments</span>
        </div>
      </div>

      <section className="panel">
        <div className="filters">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search client, return id, action…"
            aria-label="Search returns"
          />
          <select value={phase} onChange={(e) => setPhase(e.target.value)} aria-label="Filter phase">
            <option value="all">All phases</option>
            <option value="gathering">Gathering</option>
            <option value="preparation">Preparation</option>
            <option value="review">Review</option>
            <option value="client_approval">Client approval</option>
            <option value="filing">Filing</option>
          </select>
          <select value={owner} onChange={(e) => setOwner(e.target.value)} aria-label="Filter owner">
            <option value="all">Any next owner</option>
            <option value="firm">Firm-owned</option>
            <option value="client">Client-owned</option>
          </select>
          <button
            type="button"
            className={`chip-btn ${mineOnly ? "on" : ""}`}
            onClick={() => setMineOnly((v) => !v)}
          >
            {mineOnly ? "My returns" : "Everyone"}
          </button>
        </div>

        <ul className="return-list">
          {top.map((r) => (
            <li key={r.id}>
              <Link
                href={`/firm/returns/${r.id}`}
                className={`return-row ${r.blockers.length ? "urgency-critical" : r.urgencyScore > 50 ? "urgency-high" : "urgency-medium"}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div>
                  <strong>
                    {r.clientName} · {r.type} {r.year}
                  </strong>
                  <p className="muted" style={{ margin: "0.25rem 0 0" }}>
                    Next: {r.nextAction} · Owner {r.nextOwnerName}
                  </p>
                  {r.blockers[0] ? <span className="pill warn">{r.blockers[0]}</span> : null}
                </div>
                <div style={{ textAlign: "right" }}>
                  <span className="pill">{r.phase.replaceAll("_", " ")}</span>
                  <div className="muted" style={{ marginTop: "0.35rem", fontSize: "0.8rem" }}>
                    Priority {r.urgencyScore}
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="muted" style={{ marginTop: "0.85rem", marginBottom: 0 }}>
          Showing {top.length} of {ranked.length} matching returns (48 total mocked). Ranking is a
          simple deterministic score in <code>src/lib/prioritize.ts</code>.
        </p>
      </section>
    </AppShell>
  );
}

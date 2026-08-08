"use client";

import { useState } from "react";
import type { AiRecommendation } from "@/lib/types";

export function AiInsight({ items }: { items: AiRecommendation[] }) {
  const [accepted, setAccepted] = useState<Record<string, "accepted" | "corrected" | null>>({});
  const [corrections, setCorrections] = useState<Record<string, string>>({});

  return (
    <section className="ai-panel">
      <div className="ai-head">
        <div>
          <p className="eyebrow">Trustworthy AI</p>
          <h2>What Meridian recommends</h2>
          <p className="muted">
            Simulated model output — confidence, evidence, and uncertainty are fabricated for the
            prototype.
          </p>
        </div>
      </div>
      <div className="ai-list">
        {items.map((item) => {
          const decision = accepted[item.id];
          return (
            <article key={item.id} className="ai-card">
              <div className="ai-card-top">
                <h3>{item.title}</h3>
                <span className={`confidence ${item.confidence >= 0.85 ? "high" : item.confidence >= 0.7 ? "mid" : "low"}`}>
                  {Math.round(item.confidence * 100)}% confidence
                </span>
              </div>
              <p>{item.summary}</p>
              <details>
                <summary>Why this recommendation</summary>
                <p>{item.rationale}</p>
                <ul>
                  {item.evidence.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
                <p className="uncertainty">
                  <strong>Uncertainty:</strong> {item.uncertainty}
                </p>
              </details>
              <p className="suggested">
                <strong>Suggested action:</strong> {item.suggestedAction}
              </p>
              <div className="ai-actions">
                <button
                  type="button"
                  className="btn primary"
                  disabled={decision === "accepted"}
                  onClick={() => setAccepted((s) => ({ ...s, [item.id]: "accepted" }))}
                >
                  {decision === "accepted" ? "Accepted" : "Accept AI"}
                </button>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => setAccepted((s) => ({ ...s, [item.id]: "corrected" }))}
                >
                  Correct
                </button>
              </div>
              {decision === "corrected" ? (
                <label className="correction">
                  Correction note
                  <textarea
                    value={corrections[item.id] ?? ""}
                    onChange={(e) =>
                      setCorrections((c) => ({ ...c, [item.id]: e.target.value }))
                    }
                    placeholder="Tell Meridian what to use instead…"
                    rows={2}
                  />
                </label>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}

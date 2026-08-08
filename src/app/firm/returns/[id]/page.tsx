"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { AffordanceField, AffordanceLegend } from "@/components/AffordanceField";
import { AiInsight } from "@/components/AiInsight";
import { AppShell } from "@/components/AppShell";
import { StatusTimeline } from "@/components/StatusTimeline";
import { TracePanel } from "@/components/TracePanel";
import { aiRecommendations, returns } from "@/data/mock";
import type { ReturnField } from "@/lib/types";

export default function ReturnReviewPage() {
  const params = useParams<{ id: string }>();
  const taxReturn = returns.find((r) => r.id === params.id) ?? returns[0];
  const [fields, setFields] = useState<ReturnField[]>(taxReturn.fields);
  const [selectedId, setSelectedId] = useState(fields[1]?.id ?? fields[0]?.id);

  const selected = useMemo(
    () => fields.find((f) => f.id === selectedId) ?? null,
    [fields, selectedId],
  );

  return (
    <AppShell
      title={`${taxReturn.clientName} · ${taxReturn.type}`}
      subtitle="Trace every number to a source page, see affordances at a glance, and review AI with evidence."
      trail={[
        { label: "Dashboard", href: "/firm" },
        { label: taxReturn.clientName },
        { label: "Return review" },
      ]}
    >
      <div className="stack">
        <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
          <Link className="btn ghost" href={`/firm/returns/${taxReturn.id}/collaborate`}>
            Open collaboration
          </Link>
          <Link className="btn ghost" href="/firm/inventory">
            Document inventory
          </Link>
        </div>

        <StatusTimeline taxReturn={taxReturn} audience="firm" />

        <div className="grid-2">
          <section className="panel">
            <p className="eyebrow">Return fields</p>
            <h2 style={{ fontSize: "1.35rem" }}>Review with clear affordances</h2>
            <AffordanceLegend />
            {fields.map((field) => (
              <AffordanceField
                key={field.id}
                field={field}
                selected={field.id === selectedId}
                onSelect={() => setSelectedId(field.id)}
                onChange={(value) =>
                  setFields((prev) =>
                    prev.map((f) => (f.id === field.id ? { ...f, value } : f)),
                  )
                }
              />
            ))}
          </section>
          <TracePanel field={selected} />
        </div>

        <AiInsight items={aiRecommendations} />
      </div>
    </AppShell>
  );
}

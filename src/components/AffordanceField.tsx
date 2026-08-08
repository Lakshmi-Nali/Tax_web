"use client";

import type { AffordanceState, ReturnField } from "@/lib/types";

const labels: Record<AffordanceState, string> = {
  editable: "Editable",
  ai_suggested: "AI suggested",
  verified: "Verified",
  needs_approval: "Needs approval",
  locked: "Calculated",
  readonly: "Read only",
};

export function AffordanceLegend() {
  const states: AffordanceState[] = [
    "editable",
    "ai_suggested",
    "verified",
    "needs_approval",
    "locked",
    "readonly",
  ];
  return (
    <div className="affordance-legend" aria-label="Field affordance legend">
      {states.map((s) => (
        <span key={s} className={`affordance-chip state-${s}`}>
          <i />
          {labels[s]}
        </span>
      ))}
    </div>
  );
}

export function AffordanceField({
  field,
  selected,
  onSelect,
  onChange,
}: {
  field: ReturnField;
  selected?: boolean;
  onSelect?: () => void;
  onChange?: (value: string) => void;
}) {
  const editable = field.state === "editable" || field.state === "ai_suggested";
  const needsAction = field.state === "needs_approval" || field.state === "ai_suggested";

  return (
    <button
      type="button"
      className={`field-row state-${field.state} ${selected ? "is-selected" : ""} ${needsAction ? "needs-action" : ""}`}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <div className="field-meta">
        <span className="field-label">{field.label}</span>
        <span className="field-line">
          {field.form} · Line {field.line}
        </span>
      </div>
      <div className="field-value-wrap">
        {editable && onChange ? (
          <input
            className="field-input"
            value={field.value}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) => onChange(e.target.value)}
          />
        ) : (
          <span className="field-value">{field.value}</span>
        )}
        <span className={`affordance-chip state-${field.state}`}>
          <i />
          {labels[field.state]}
          {typeof field.confidence === "number" ? ` · ${Math.round(field.confidence * 100)}%` : ""}
        </span>
        {field.whyLocked ? <span className="field-lock-reason">{field.whyLocked}</span> : null}
      </div>
    </button>
  );
}

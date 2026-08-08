import { statusCopy } from "@/data/mock";
import type { ReturnPhase, TaxReturn } from "@/lib/types";

const order: ReturnPhase[] = [
  "intake",
  "gathering",
  "preparation",
  "review",
  "client_approval",
  "filing",
  "complete",
];

export function StatusTimeline({
  taxReturn,
  audience,
}: {
  taxReturn: TaxReturn;
  audience: "client" | "firm";
}) {
  const currentIdx = order.indexOf(taxReturn.phase);

  return (
    <section className="status-panel">
      <div className="status-hero">
        <div>
          <p className="eyebrow">Shared status</p>
          <h2>{statusCopy[taxReturn.phase][audience]}</h2>
          <p className="muted">{statusCopy[taxReturn.phase].meaning}</p>
        </div>
        <div className="status-next">
          <span className="eyebrow">Next action</span>
          <strong>{taxReturn.nextAction}</strong>
          <span>
            Owned by {taxReturn.nextOwnerName} ({taxReturn.nextOwner})
          </span>
        </div>
      </div>

      <ol className="timeline">
        {order.map((phase, idx) => {
          const state = idx < currentIdx ? "done" : idx === currentIdx ? "current" : "upcoming";
          return (
            <li key={phase} className={`timeline-item ${state}`}>
              <span className="dot" />
              <div>
                <strong>{statusCopy[phase][audience]}</strong>
                <span>{statusCopy[phase].meaning}</span>
              </div>
            </li>
          );
        })}
      </ol>

      {taxReturn.blockers.length ? (
        <div className="blocker-box">
          <strong>Blocking completion</strong>
          <ul>
            {taxReturn.blockers.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="clear-box">No blockers on this return.</div>
      )}

      <div className="progress-meter" aria-label="Return progress">
        <div style={{ width: `${taxReturn.progress}%` }} />
        <span>{taxReturn.progress}% complete</span>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { onboardingSteps, tasks, focusReturn } from "@/data/mock";

export default function ClientHomePage() {
  const openTasks = tasks.filter((t) => t.owner === "client" && t.status === "open");
  const primary = onboardingSteps.find((s) => s.primary) ?? onboardingSteps.find((s) => !s.done);

  return (
    <AppShell
      title="Welcome, Maya"
      subtitle="Your next action is clear in under 10 seconds — no training required."
      trail={[{ label: "Client home" }]}
    >
      <div className="stack">
        <section className="primary-next">
          <p className="eyebrow" style={{ color: "#d9f1ee" }}>
            Do this next
          </p>
          <h2>{primary?.title}</h2>
          <p>{primary?.detail}</p>
          <Link className="btn" href="/client/documents/doc-3">
            Upload 1099-B now
          </Link>
        </section>

        <div className="grid-2">
          <section className="panel">
            <p className="eyebrow">Progress</p>
            <h2>Getting your return ready</h2>
            <ol className="timeline" style={{ marginTop: "1rem" }}>
              {onboardingSteps.map((step) => (
                <li key={step.id} className={`timeline-item ${step.done ? "done" : step.primary ? "current" : "upcoming"}`}>
                  <span className="dot" />
                  <div>
                    <strong>{step.title}</strong>
                    <span>{step.detail}</span>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="panel">
            <p className="eyebrow">Open requests</p>
            <h2>Waiting on you</h2>
            <ul className="task-list" style={{ marginTop: "0.85rem" }}>
              {openTasks.map((task) => (
                <li key={task.id} className={`task-item urgency-${task.urgency}`}>
                  <div>
                    <strong>{task.title}</strong>
                    <p className="muted" style={{ margin: "0.25rem 0 0" }}>
                      {task.description}
                    </p>
                    <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.45rem", flexWrap: "wrap" }}>
                      {task.documentId ? (
                        <Link href={`/client/documents/${task.documentId}`}>Document</Link>
                      ) : null}
                      {task.threadId ? <Link href="/client/messages">Message</Link> : null}
                      <Link href="/client/status">Status</Link>
                    </div>
                  </div>
                  <span className="pill warn">Due {task.due}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="panel">
          <p className="eyebrow">Orientation</p>
          <h2>Only what matters on day one</h2>
          <p className="muted">
            Navigation stays short: Home, Documents, Messages, Return status. Firm-internal review
            tools stay hidden until you become a multi-role user.
          </p>
          <p style={{ marginBottom: 0 }}>
            Current return <strong>{focusReturn.id}</strong> is in{" "}
            <strong>{focusReturn.phase.replaceAll("_", " ")}</strong> — next owner is you.
          </p>
        </section>
      </div>
    </AppShell>
  );
}

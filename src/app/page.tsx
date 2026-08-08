"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { roleLabels } from "@/data/mock";
import { useRole } from "@/components/RoleProvider";
import { homeForRole } from "@/lib/roles";
import type { RoleId } from "@/lib/types";

const featured: { role: RoleId; blurb: string }[] = [
  { role: "client", blurb: "First-run clarity: know your next action in seconds." },
  { role: "preparer", blurb: "Actionable queue ranked by blockers and urgency." },
  { role: "reviewer", blurb: "Trace every number back to a source page." },
];

export default function HomePage() {
  const router = useRouter();
  const { setRole } = useRole();

  const enter = (role: RoleId) => {
    setRole(role);
    router.push(homeForRole(role));
  };

  return (
    <main className="hero-entry">
      <section className="hero">
        <Link className="brand" href="/">
          Meridian
        </Link>
        <h1>An AI tax platform you can click through.</h1>
        <p>
          Greenfield prototype for the AI Engineer case study — source traceability, role-aware
          shells, collaboration, status clarity, and trustworthy AI. All data is mocked for a fast
          Vercel deploy.
        </p>
        <div className="hero-actions">
          <button type="button" className="btn primary" onClick={() => enter("preparer")}>
            Enter as preparer
          </button>
          <button type="button" className="btn ghost" onClick={() => enter("client")}>
            Enter as new client
          </button>
        </div>
        <div className="role-grid">
          {featured.map((f) => (
            <button key={f.role} type="button" className="role-card" onClick={() => enter(f.role)}>
              <strong>{roleLabels[f.role]}</strong>
              <span className="muted">{f.blurb}</span>
            </button>
          ))}
        </div>
        <p className="sim-note">
          Challenges covered: 01 Traceability · 02 Collaboration · 03 Where to start · 04 Context
          navigation · 05 Roles · 06 Status · 07 Dashboard · 08 Affordances · 09 Scale · 10 Trustworthy
          AI. See README for real vs simulated.
        </p>
      </section>
    </main>
  );
}

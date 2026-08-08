"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRole } from "@/components/RoleProvider";
import { roleLabels } from "@/data/mock";
import { homeForRole, navForRole } from "@/lib/roles";
import type { RoleId } from "@/lib/types";

const allRoles: RoleId[] = [
  "client",
  "preparer",
  "reviewer",
  "firm_admin",
  "business_owner",
  "seasonal",
];

export function AppShell({
  children,
  title,
  subtitle,
  trail,
}: {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  trail?: { label: string; href?: string }[];
}) {
  const pathname = usePathname();
  const { role, setRole, personName, dualContext, setDualContext } = useRole();
  const nav = navForRole(role);

  return (
    <div className="shell">
      <header className="topbar">
        <div className="brand-block">
          <Link href={homeForRole(role)} className="brand">
            Meridian
          </Link>
          <span className="brand-tag">AI tax workspace</span>
        </div>
        <nav className="main-nav" aria-label="Primary">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link key={item.href} href={item.href} className={active ? "nav-link active" : "nav-link"}>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="role-controls">
          <label className="role-label">
            Viewing as
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as RoleId)}
              aria-label="Switch role"
            >
              {allRoles.map((r) => (
                <option key={r} value={r}>
                  {roleLabels[r]}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className={`dual-toggle ${dualContext ? "on" : ""}`}
            onClick={() => setDualContext(!dualContext)}
            title="Firm employee who also has a personal return"
          >
            {dualContext ? "Firm + personal" : "Single context"}
          </button>
          <div className="who">
            <strong>{personName}</strong>
            <span>{roleLabels[role]}</span>
          </div>
        </div>
      </header>

      {dualContext ? (
        <div className="dual-banner">
          You are in <strong>firm work</strong> context. Your personal 1040 stays one click away —{" "}
          <Link href="/client">open personal return</Link>
          {" · "}
          <Link href="/firm">back to firm queue</Link>
        </div>
      ) : null}

      <div className="page-frame">
        {trail?.length ? (
          <ol className="trail" aria-label="Context trail">
            {trail.map((t, i) => (
              <li key={`${t.label}-${i}`}>
                {t.href ? <Link href={t.href}>{t.label}</Link> : <span>{t.label}</span>}
              </li>
            ))}
          </ol>
        ) : null}
        {(title || subtitle) && (
          <div className="page-heading">
            {title ? <h1>{title}</h1> : null}
            {subtitle ? <p>{subtitle}</p> : null}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

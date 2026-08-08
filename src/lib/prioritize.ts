import type { TaxReturn } from "@/lib/types";

export function rankReturns(items: TaxReturn[]) {
  return [...items].sort((a, b) => {
    if (b.urgencyScore !== a.urgencyScore) return b.urgencyScore - a.urgencyScore;
    return +new Date(b.updatedAt) - +new Date(a.updatedAt);
  });
}

export function filterReturns(
  items: TaxReturn[],
  opts: { query?: string; phase?: string; owner?: string; mineOnly?: boolean; preparer?: string },
) {
  const q = opts.query?.trim().toLowerCase() ?? "";
  return items.filter((r) => {
    if (opts.phase && opts.phase !== "all" && r.phase !== opts.phase) return false;
    if (opts.owner && opts.owner !== "all" && r.nextOwner !== opts.owner) return false;
    if (opts.mineOnly && opts.preparer && r.preparer !== opts.preparer) return false;
    if (!q) return true;
    return (
      r.clientName.toLowerCase().includes(q) ||
      r.id.toLowerCase().includes(q) ||
      r.nextAction.toLowerCase().includes(q) ||
      r.type.toLowerCase().includes(q)
    );
  });
}

export function filterDocuments<
  T extends { name: string; type: string; status: string; tags: string[]; id: string },
>(items: T[], opts: { query?: string; type?: string; status?: string }): T[] {
  const q = opts.query?.trim().toLowerCase() ?? "";
  return items.filter((d) => {
    if (opts.type && opts.type !== "all" && d.type !== opts.type) return false;
    if (opts.status && opts.status !== "all" && d.status !== opts.status) return false;
    if (!q) return true;
    return (
      d.name.toLowerCase().includes(q) ||
      d.type.toLowerCase().includes(q) ||
      d.id.toLowerCase().includes(q) ||
      d.tags.some((t) => t.includes(q))
    );
  });
}

"use client";

import { AppShell } from "@/components/AppShell";
import { StatusTimeline } from "@/components/StatusTimeline";
import { focusReturn } from "@/data/mock";

export default function ClientStatusPage() {
  return (
    <AppShell
      title="Return status"
      subtitle="Same underlying phases as the firm — worded so clients and CPAs share a mental model."
      trail={[{ label: "Home", href: "/client" }, { label: "Return status" }]}
    >
      <StatusTimeline taxReturn={focusReturn} audience="client" />
      <p className="sim-note">
        Client view hides internal review checklists and preparer assignments beyond the named next
        owner. Firm view exposes more operational detail on the same phase model.
      </p>
    </AppShell>
  );
}

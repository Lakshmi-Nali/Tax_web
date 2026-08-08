import type { RoleId } from "@/lib/types";

export interface NavItem {
  href: string;
  label: string;
  hint?: string;
}

export function navForRole(role: RoleId): NavItem[] {
  switch (role) {
    case "client":
    case "business_owner":
      return [
        { href: "/client", label: "Home", hint: "Your next step" },
        { href: "/client/documents", label: "Documents" },
        { href: "/client/messages", label: "Messages" },
        { href: "/client/status", label: "Return status" },
      ];
    case "preparer":
    case "seasonal":
      return [
        { href: "/firm", label: "Dashboard", hint: "What to work on" },
        { href: "/firm/returns/ret-1000", label: "Active return" },
        { href: "/firm/inventory", label: "Document inventory" },
        { href: "/firm/returns/ret-1000/collaborate", label: "Collaboration" },
      ];
    case "reviewer":
      return [
        { href: "/firm", label: "Review queue" },
        { href: "/firm/returns/ret-1000", label: "Return review" },
        { href: "/firm/inventory", label: "Evidence room" },
      ];
    case "firm_admin":
      return [
        { href: "/firm", label: "Firm dashboard" },
        { href: "/firm/inventory", label: "All documents" },
        { href: "/firm/returns/ret-1000", label: "Sample return" },
      ];
    default:
      return [{ href: "/", label: "Start" }];
  }
}

export function homeForRole(role: RoleId) {
  if (role === "client" || role === "business_owner") return "/client";
  return "/firm";
}

export function isClientRole(role: RoleId) {
  return role === "client" || role === "business_owner";
}

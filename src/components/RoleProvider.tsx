"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { RoleId } from "@/lib/types";
import { people } from "@/data/mock";

interface RoleContextValue {
  role: RoleId;
  setRole: (role: RoleId) => void;
  personName: string;
  dualContext: boolean;
  setDualContext: (v: boolean) => void;
}

const RoleContext = createContext<RoleContextValue | null>(null);

function subscribe() {
  return () => {};
}

function readRole(): RoleId {
  if (typeof window === "undefined") return "preparer";
  return (window.localStorage.getItem("meridian-role") as RoleId | null) ?? "preparer";
}

function readDual(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem("meridian-dual") === "1";
}

export function RoleProvider({ children }: { children: ReactNode }) {
  const storedRole = useSyncExternalStore(subscribe, readRole, () => "preparer" as RoleId);
  const storedDual = useSyncExternalStore(subscribe, readDual, () => false);
  const [roleOverride, setRoleOverride] = useState<RoleId | null>(null);
  const [dualOverride, setDualOverride] = useState<boolean | null>(null);

  const role = roleOverride ?? storedRole;
  const dualContext = dualOverride ?? storedDual;

  const setRole = (next: RoleId) => {
    setRoleOverride(next);
    window.localStorage.setItem("meridian-role", next);
  };

  const value = useMemo(
    () => {
      const person = people.find((p) => p.role === role);
      return {
        role,
        setRole,
        personName: person?.name ?? "Demo user",
        dualContext,
        setDualContext: (v: boolean) => {
          setDualOverride(v);
          window.localStorage.setItem("meridian-dual", v ? "1" : "0");
        },
      };
    },
    [role, dualContext],
  );

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
}

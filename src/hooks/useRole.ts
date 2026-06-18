import { useCallback, useEffect, useState } from "react";
import { DEFAULT_ROLE, ROLES, type Role } from "@/content/roles";

const VALID: Role[] = ROLES.map((r) => r.id);
const KEY = "portfolio_role";

function readInitial(): Role {
  const param = new URLSearchParams(window.location.search).get("role");
  if (param && VALID.includes(param as Role)) return param as Role;
  const stored = localStorage.getItem(KEY);
  if (stored && VALID.includes(stored as Role)) return stored as Role;
  return DEFAULT_ROLE;
}

export function useRole() {
  const [role, setRoleState] = useState<Role>(DEFAULT_ROLE);

  useEffect(() => {
    setRoleState(readInitial());
  }, []);

  const setRole = useCallback((next: Role) => {
    setRoleState(next);
    localStorage.setItem(KEY, next);
    const url = new URL(window.location.href);
    url.searchParams.set("role", next);
    window.history.replaceState({}, "", url);
  }, []);

  return { role, setRole };
}

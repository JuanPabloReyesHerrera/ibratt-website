import type { UserRole } from "./auth.types";

// Roles válidos (mismo orden que roleEnum en lib/db/schema/profiles.schema.ts)
export const USER_ROLES: readonly UserRole[] = ["artist", "producer"];

export function isUserRole(value: unknown): value is UserRole {
  return typeof value === "string" && USER_ROLES.includes(value as UserRole);
}

// Panel privado que corresponde a cada rol (null = cliente sin panel)
export function getPanelPath(role: UserRole | null): string | null {
  if (role === "producer") return "/producer";
  if (role === "artist") return "/artist";
  return null;
}

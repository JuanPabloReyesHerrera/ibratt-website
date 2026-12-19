/**
 * AUTH GUARDS
 *
 * Helpers de servidor para saber quién está navegando y proteger páginas por rol.
 * - getSession: usuario + rol de la petición actual (cacheado por request)
 * - requireRole: redirige a /login si no hay sesión; indica si el rol tiene acceso
 *
 * El proxy solo redirige a quien no tiene sesión; la autorización por rol se
 * hace aquí, lo más cerca posible de los datos.
 */

import { cache } from "react";
import { redirect } from "next/navigation";
import { getAuthService } from "./auth.service";
import { getUserRole } from "./db/profiles.queries";
import type { AuthUser, UserRole } from "./core/auth.types";

export type Session = {
  user: AuthUser;
  role: UserRole | null;
};

// React cache: varias llamadas en el mismo render hacen una sola consulta
export const getSession = cache(async (): Promise<Session | null> => {
  const auth = await getAuthService();
  const result = await auth.getUser();
  if (result.error !== null) return null;

  const role = await getUserRole(result.data.id);
  return { user: result.data, role };
});

export async function requireRole(
  roles: UserRole[],
  currentPath: string,
): Promise<{ session: Session; allowed: boolean }> {
  const session = await getSession();
  if (!session) {
    redirect(`/login?next=${encodeURIComponent(currentPath)}`);
  }

  const allowed = session.role !== null && roles.includes(session.role);
  return { session, allowed };
}

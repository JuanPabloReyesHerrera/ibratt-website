// Queries de perfiles (roles) contra Supabase
import { createClient } from "@/lib/supabase/server";
import type { UserRole } from "../core/auth.types";
import { isUserRole } from "../core/roles";

/**
 * Rol del usuario según la tabla `profiles`.
 * Retorna null si no tiene perfil, si el rol no es válido o si la query falla
 * (por ejemplo, si falta la policy de RLS): sin rol no hay acceso a zonas privadas.
 */
export async function getUserRole(userId: string): Promise<UserRole | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    console.error("[getUserRole]", error.message);
    return null;
  }

  const role: unknown = data?.role;
  return isUserRole(role) ? role : null;
}

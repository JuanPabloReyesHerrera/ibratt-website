import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

/**
 * PROXY (en Next 16 reemplaza a middleware.ts)
 *
 * - Refresca la sesión de Supabase en cada request para que los Server
 *   Components siempre lean un token válido.
 * - Redirige a /login las rutas privadas (/artist, /producer) si no hay sesión.
 */
export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    // Todo excepto archivos estáticos, imágenes y audio
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|mp3|wav|woff2?)$).*)",
  ],
};

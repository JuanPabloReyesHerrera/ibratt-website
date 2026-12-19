import { NextResponse, type NextRequest } from "next/server";
import { getAuthService } from "@/features/auth/auth.service";
import { safeNextPath } from "@/features/auth/core/redirect";

/**
 * Callback de Supabase Auth (flujo PKCE).
 * Llegan aquí: Google OAuth, el link de confirmación de email y el de
 * recuperación de contraseña. Cambia el ?code= por una sesión y redirige a ?next=.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const next = safeNextPath(searchParams.get("next"));

  if (code) {
    const auth = await getAuthService();
    const result = await auth.exchangeCodeForSession(code);
    if (result.error === null) {
      return NextResponse.redirect(new URL(next, origin));
    }
    console.error("[auth/callback]", result.error);
  }

  return NextResponse.redirect(new URL("/login?error=auth", origin));
}

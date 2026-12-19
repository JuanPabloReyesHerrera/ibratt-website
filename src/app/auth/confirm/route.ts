import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { getAuthService } from "@/features/auth/auth.service";
import { safeNextPath } from "@/features/auth/core/redirect";

const EMAIL_OTP_TYPES: EmailOtpType[] = [
  "signup",
  "invite",
  "magiclink",
  "recovery",
  "email_change",
  "email",
];

function isEmailOtpType(value: string | null): value is EmailOtpType {
  return EMAIL_OTP_TYPES.includes(value as EmailOtpType);
}

/**
 * Confirmación por token_hash (plantillas de email de Supabase).
 * Plantillas sugeridas:
 *   Confirm signup:  {{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email&next=/
 *   Reset password:  {{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=recovery&next=/update-password
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type");
  const next = safeNextPath(searchParams.get("next"));

  if (tokenHash && isEmailOtpType(type)) {
    const auth = await getAuthService();
    const result = await auth.verifyEmailOtp(tokenHash, type);
    if (result.error === null) {
      return NextResponse.redirect(new URL(next, origin));
    }
    console.error("[auth/confirm]", result.error);
  }

  return NextResponse.redirect(new URL("/login?error=auth", origin));
}

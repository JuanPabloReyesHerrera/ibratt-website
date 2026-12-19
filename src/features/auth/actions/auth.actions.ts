"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getAuthService } from "../auth.service";
import {
  forgotPasswordSchema,
  loginSchema,
  signupSchema,
  updatePasswordSchema,
  type LoginFormData,
  type SignupFormData,
  type UpdatePasswordFormData,
} from "../schemas/auth.schemas";
import { AuthResult, AuthUser } from "../core/auth.types";
import { buildCallbackUrl } from "../core/redirect";

// Origen real de la petición (localhost, preview de Vercel o producción).
// Se calcula en el servidor para no confiar en URLs enviadas por el cliente.
async function getOrigin(): Promise<string> {
  const origin = (await headers()).get("origin");
  return origin ?? siteConfig.url;
}

// ─── Sign Up ───────────────────────────────────────────────────────────────────
export async function signupAction(
  data: SignupFormData,
  next = "/",
): Promise<AuthResult<{ needsEmailConfirmation: boolean }>> {
  // Validación en el servidor — no depender solo del cliente
  const parsed = signupSchema.safeParse(data);
  if (!parsed.success) {
    return { data: null, error: "Revisa los datos del formulario." };
  }

  const auth = await getAuthService();
  const emailRedirectTo = buildCallbackUrl(await getOrigin(), next);
  const result = await auth.signUp(parsed.data, emailRedirectTo);

  if (result.error !== null) return result;

  revalidatePath("/", "layout");
  return {
    data: { needsEmailConfirmation: result.data.needsEmailConfirmation },
    error: null,
  };
}

// ─── Sign In ───────────────────────────────────────────────────────────────────
export async function loginAction(
  data: LoginFormData,
): Promise<AuthResult<AuthUser>> {
  const parsed = loginSchema.safeParse(data);
  if (!parsed.success) {
    return { data: null, error: "Email o contraseña inválidos." };
  }

  const auth = await getAuthService();
  const result = await auth.signIn(parsed.data);

  if (result.error) return result;

  revalidatePath("/", "layout");
  return result;
}

// ─── Sign Out ──────────────────────────────────────────────────────────────────
export async function signoutAction(): Promise<void> {
  const auth = await getAuthService();
  await auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}

// ─── Google OAuth ──────────────────────────────────────────────────────────────
// Retorna la URL — el cliente hace el redirect (no podemos redirect() en OAuth)
export async function signInWithGoogleAction(
  next = "/",
): Promise<AuthResult<{ url: string }>> {
  const auth = await getAuthService();
  return auth.signInWithGoogle(buildCallbackUrl(await getOrigin(), next));
}

// ─── Recuperar contraseña ──────────────────────────────────────────────────────
// Siempre responde lo mismo para no revelar qué correos tienen cuenta
export async function requestPasswordResetAction(
  email: string,
): Promise<AuthResult> {
  const parsed = forgotPasswordSchema.safeParse({ email });
  if (!parsed.success) return { data: null, error: "Email inválido." };

  const auth = await getAuthService();
  const redirectTo = buildCallbackUrl(await getOrigin(), "/update-password");
  const result = await auth.sendPasswordReset(parsed.data.email, redirectTo);

  if (result.error) {
    console.error("[requestPasswordResetAction]", result.error);
  }
  return { data: undefined, error: null };
}

// ─── Nueva contraseña ──────────────────────────────────────────────────────────
export async function updatePasswordAction(
  data: UpdatePasswordFormData,
): Promise<AuthResult> {
  const parsed = updatePasswordSchema.safeParse(data);
  if (!parsed.success) {
    return { data: null, error: "Revisa la nueva contraseña." };
  }

  const auth = await getAuthService();
  const result = await auth.updatePassword(parsed.data.password);
  if (result.error) return result;

  revalidatePath("/", "layout");
  return { data: undefined, error: null };
}

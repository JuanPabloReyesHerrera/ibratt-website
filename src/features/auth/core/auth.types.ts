import type { EmailOtpType } from "@supabase/supabase-js";
import { LoginFormData, SignupFormData } from "../schemas/auth.schemas";

export type AuthUser = {
  id: string;
  email: string;
  name?: string;
  phone?: string;
  avatarUrl?: string;
};

// Roles con acceso a zonas privadas. Debe coincidir con roleEnum en lib/db/schema
export type UserRole = "artist" | "producer";

export type AuthResult<T = void> =
  { data: T; error: null } | { data: null; error: string };

// Resultado del registro: si Supabase exige confirmar el email no hay sesión todavía
export type SignUpResult = {
  user: AuthUser;
  needsEmailConfirmation: boolean;
};

export interface IAuthProvider {
  signUp(
    data: SignupFormData,
    emailRedirectTo?: string,
  ): Promise<AuthResult<SignUpResult>>;
  signIn(data: LoginFormData): Promise<AuthResult<AuthUser>>;
  signOut(): Promise<AuthResult>;
  getUser(): Promise<AuthResult<AuthUser>>;
  signInWithGoogle(redirectTo?: string): Promise<AuthResult<{ url: string }>>;
  exchangeCodeForSession(code: string): Promise<AuthResult>;
  verifyEmailOtp(tokenHash: string, type: EmailOtpType): Promise<AuthResult>;
  sendPasswordReset(email: string, redirectTo: string): Promise<AuthResult>;
  updatePassword(password: string): Promise<AuthResult>;
}

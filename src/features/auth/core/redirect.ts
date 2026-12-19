/**
 * Valida el parámetro ?next= antes de redirigir.
 * Solo acepta rutas internas ("/algo") para evitar redirecciones abiertas
 * hacia dominios externos ("//evil.com", "https://evil.com", "/\\evil.com").
 */
export function safeNextPath(
  next: string | null | undefined,
  fallback = "/",
): string {
  if (!next) return fallback;
  if (!next.startsWith("/")) return fallback;
  if (next.startsWith("//")) return fallback;
  // Barras invertidas y caracteres de control: los navegadores los normalizan a "/"
  if (/[\\\u0000-\u001f]/.test(next)) return fallback;
  return next;
}

// Construye la URL de /auth/callback con el destino final codificado
export function buildCallbackUrl(origin: string, next = "/"): string {
  const url = new URL("/auth/callback", origin);
  url.searchParams.set("next", safeNextPath(next));
  return url.toString();
}

"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { GoogleIcon } from "@/components/ui/google-icon";
import { signInWithGoogleAction } from "../actions/auth.actions";

type GoogleAuthButtonProps = {
  label: string;
  // Ruta interna a la que vuelve el usuario después de autenticarse
  next?: string;
};

/**
 * Botón de Google OAuth.
 * Pide la URL de autorización al servidor y redirige el navegador a Google.
 * Al volver, /auth/callback crea la sesión y envía al usuario a `next`.
 */
export function GoogleAuthButton({ label, next = "/" }: GoogleAuthButtonProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleClick() {
    setError(null);
    startTransition(async () => {
      const result = await signInWithGoogleAction(next);
      if (result.error !== null) {
        setError(result.error);
        return;
      }
      window.location.assign(result.data.url);
    });
  }

  return (
    <div className="w-full flex flex-col gap-1">
      <Button
        variant="outline"
        className="w-full"
        type="button"
        onClick={handleClick}
        disabled={isPending}
      >
        {isPending ? "Redirecting..." : label}
        <GoogleIcon />
      </Button>
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

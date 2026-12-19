"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

/**
 * Error boundary global de la app.
 * Next 16 pasa `unstable_retry` para volver a intentar el render del segmento.
 */
export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="dark min-h-[60svh] flex items-center justify-center px-6">
      <div className="max-w-sm text-center flex flex-col items-center gap-4">
        <h1 className="text-2xl font-semibold text-foreground">
          Algo salió mal
        </h1>
        <p className="text-sm text-muted-foreground">
          Intenta de nuevo. Si el problema sigue, escríbeme desde la página de
          contacto.
        </p>
        <div className="flex items-center gap-2">
          <Button onClick={() => unstable_retry()}>Reintentar</Button>
          <Button asChild variant="outline">
            <Link href="/">Ir al inicio</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

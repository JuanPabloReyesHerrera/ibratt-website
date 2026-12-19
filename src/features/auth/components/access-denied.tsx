import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SignOutButton } from "./sign-out-button";

type AccessDeniedProps = {
  email: string;
};

/**
 * Se muestra cuando hay sesión pero el rol no tiene acceso a la página.
 * Los roles se asignan en la tabla `profiles` (ver supabase/sql/roles-y-maquetas.sql).
 */
export function AccessDenied({ email }: AccessDeniedProps) {
  return (
    <div className="dark min-h-[60svh] flex items-center justify-center px-6">
      <div className="max-w-sm text-center flex flex-col items-center gap-4">
        <ShieldAlert className="size-10 text-amber-400" />
        <h1 className="text-2xl font-semibold text-foreground">
          Acceso restringido
        </h1>
        <p className="text-sm text-muted-foreground">
          La cuenta <span className="text-foreground">{email}</span> no tiene
          permiso para ver esta sección.
        </p>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline">
            <Link href="/">Ir al inicio</Link>
          </Button>
          <SignOutButton label="Cambiar de cuenta" />
        </div>
      </div>
    </div>
  );
}

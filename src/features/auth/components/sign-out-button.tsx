import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { signoutAction } from "../actions/auth.actions";

type SignOutButtonProps = {
  className?: string;
  label?: string;
};

/**
 * Botón de cerrar sesión.
 * Es un <form> con server action: funciona en Server y Client Components
 * y no necesita JavaScript en el cliente.
 */
export function SignOutButton({
  className,
  label = "Salir",
}: SignOutButtonProps) {
  return (
    <form action={signoutAction}>
      <Button
        type="submit"
        variant="ghost"
        className={cn("dark text-foreground gap-2", className)}
      >
        <LogOut className="size-4" />
        {label}
      </Button>
    </form>
  );
}

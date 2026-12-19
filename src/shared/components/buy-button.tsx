import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  // Página donde se elige la licencia (normalmente /beats/[id])
  href: string;
  label?: string;
  className?: string;
  variant?: "default" | "destructive" | "outline" | "ghost";
};

/**
 * Botón de compra: lleva a la página del producto para elegir la licencia.
 * Es un <Link> para que Next prefetchee la página y funcione sin JS.
 */
export function BuyButton({
  href,
  label,
  className,
  variant = "default",
}: Props) {
  return (
    <Button
      asChild
      variant={variant}
      className={cn(
        variant === "default" &&
          "bg-amber-300 hover:bg-amber-300/80 text-zinc-950 font-semibold",
        className,
      )}
    >
      <Link href={href} aria-label={label ? `Comprar: ${label}` : "Comprar"}>
        {label ?? <ShoppingCart className="w-4 h-4" />}
      </Link>
    </Button>
  );
}

import { formatPrice } from "@/lib/utils";
import type { CartItem } from "@/features/cart/core/cart.types";

/**
 * Mensaje de pedido para WhatsApp.
 * Mientras no haya pago en línea, la compra se cierra por chat:
 * el mensaje lleva cada beat, su licencia, el total y el correo de la cuenta.
 */
export function buildOrderMessage(items: CartItem[], email: string): string {
  const total = items.reduce((sum, item) => sum + item.plan.price, 0);

  const lines = items.map(
    (item) =>
      `• "${item.name}" — ${item.plan.label} (${formatPrice(item.plan.price)})`,
  );

  return [
    "Hola IBRATT, quiero comprar:",
    ...lines,
    `Total: ${formatPrice(total)}`,
    `Mi cuenta: ${email}`,
  ].join("\n");
}

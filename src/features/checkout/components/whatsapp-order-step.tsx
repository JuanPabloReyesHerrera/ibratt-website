"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui";
import { getWhatsappUrl } from "@/config/site";
import { formatPrice } from "@/lib/utils";
import type { CartItem } from "@/features/cart/store/useCartStore";
import { buildOrderMessage } from "../core/order-message";

type WhatsappOrderStepProps = {
  items: CartItem[];
  total: number;
  email: string;
};

/**
 * Último paso del checkout mientras no hay pasarela de pago:
 * abre WhatsApp con el pedido listo para enviar.
 */
export function WhatsappOrderStep({
  items,
  total,
  email,
}: WhatsappOrderStepProps) {
  const href = getWhatsappUrl(buildOrderMessage(items, email));

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-zinc-100 mb-1">
          Finalizar compra
        </h3>
        <p className="text-sm text-zinc-500">
          El pago en línea todavía no está activo. Envíame el pedido por
          WhatsApp: te paso los datos de pago y, al confirmarlo, te envío los
          archivos.
        </p>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-zinc-500">Cuenta</span>
          <span className="text-zinc-300 truncate ml-4">{email}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-500">Total</span>
          <span className="text-amber-400 font-semibold text-base">
            {formatPrice(total)}
          </span>
        </div>
      </div>

      <Button
        asChild
        className="w-full bg-amber-400 hover:bg-amber-300 text-zinc-950 font-semibold py-6 text-base"
      >
        <Link href={href} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="size-5" />
          Enviar pedido por WhatsApp
        </Link>
      </Button>
    </div>
  );
}

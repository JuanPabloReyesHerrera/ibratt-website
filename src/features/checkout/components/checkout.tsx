"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useShallow } from "zustand/shallow";
import { Button } from "@/components/ui";
import { useCartStore } from "@/features/cart/store/useCartStore";
import HeaderBack from "@/shared/components/header-back";
import { LoadingSkeleton } from "@/shared/components";
import { useHydrated } from "@/shared/hooks/use-hydrated";
import type { AuthMode } from "../store/checkout.store";
import { CheckoutAuthStep } from "./checkout-auth-step";
import { ProductSummaryCard } from "./product-summary-card";
import { WhatsappOrderStep } from "./whatsapp-order-step";

type CheckoutProps = {
  // Correo de la sesión actual (null si no ha iniciado sesión)
  userEmail: string | null;
};

/**
 * CHECKOUT
 * 1. Resumen del carrito (izquierda)
 * 2. Cuenta: login o registro si no hay sesión
 * 3. Finalizar: pedido por WhatsApp (hasta conectar una pasarela de pago)
 */
export function Checkout({ userEmail }: CheckoutProps) {
  const router = useRouter();
  // El carrito vive en localStorage: esperar a hidratar evita parpadeos y errores
  const hydrated = useHydrated();
  const { items, total } = useCartStore(
    useShallow((state) => ({ items: state.items, total: state.total })),
  );
  const [authMode, setAuthMode] = useState<AuthMode>("login");

  if (!hydrated) return <LoadingSkeleton />;

  // Guard: carrito vacío
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-zinc-500 mb-4">
            No hay ningún producto seleccionado.
          </p>
          <Button
            variant="ghost"
            onClick={() => router.push("/beats")}
            className="text-amber-400 hover:text-amber-300"
          >
            Ver catálogo
          </Button>
        </div>
      </div>
    );
  }

  // Tras login/registro: el servidor vuelve a renderizar con la sesión
  function handleAuthSuccess() {
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top nav */}
      <HeaderBack />

      {/* Main layout */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-10 lg:gap-16">
          {/* ── Left: resumen del carrito (sticky en desktop) ── */}
          <ProductSummaryCard />

          {/* ── Right: cuenta y finalizar ── */}
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            {userEmail ? (
              <WhatsappOrderStep
                items={items}
                total={total()}
                email={userEmail}
              />
            ) : (
              <CheckoutAuthStep
                mode={authMode}
                onModeChange={setAuthMode}
                onSuccess={handleAuthSuccess}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

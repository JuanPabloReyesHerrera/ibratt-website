"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui";
import { getWhatsappUrl } from "@/config/site";
import { useCartStore } from "@/features/cart/store/useCartStore";
import { type Beat as BeatType } from "../core/beat.types";
import {
  getBeatLicensePlans,
  type BeatLicensePlan,
} from "../core/beat.license";
import { useBeatPlayer } from "../hooks/use-beat-player";
import { BeatCard } from "./ui/beat-card";
import { LicenseSelector } from "./license-selector";

type BeatProps = {
  // El beat llega del servidor (getBeatById): funciona con links directos
  beat: BeatType;
};

export function Beat({ beat }: BeatProps) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const { handlePlay, isThisBeatPlaying } = useBeatPlayer();

  // Licencias con precio en la base de datos para este beat
  const plans = useMemo(() => getBeatLicensePlans(beat), [beat]);
  const [selectedPlan, setSelectedPlan] = useState<BeatLicensePlan | null>(
    null,
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleContinue = () => {
    if (!selectedPlan) return;
    // Guarda la licencia elegida en el carrito y pasa al checkout
    addItem({
      productId: beat.id,
      name: beat.name,
      cover: beat.cover,
      plan: selectedPlan,
    });
    router.push("/checkout");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top nav */}
      <header className="border-b border-zinc-900 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver
          </button>

          {/* Logo / brand */}
          <span className="text-zinc-600 text-sm tracking-widest uppercase font-medium">
            Ibratt
          </span>

          {/* Spacer para centrar el logo */}
          <div className="w-16" />
        </div>
      </header>

      {/* Main layout */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-10 lg:gap-16">
          {/* ── Left: product card (sticky en desktop) ── */}
          <BeatCard
            beat={beat}
            selectedPlan={selectedPlan}
            isPlaying={isThisBeatPlaying(beat.id)}
            onPlay={() => handlePlay(beat.id)}
          />

          {/* ── Right: checkout flow ── */}
          <div className="relative bg-linear-to-t from-zinc-950 from-50% via-zinc-950 via-90%">
            {/* ── Paso 1: Elegir licencia ── */}
            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-zinc-100 mb-1">
                  Elige tu licencia
                </h2>
                <p className="text-sm text-zinc-500">
                  Selecciona el tipo de uso que le darás a este beat.
                </p>
              </div>

              {plans.length > 0 ? (
                <>
                  <LicenseSelector
                    plans={plans}
                    selectedPlanId={selectedPlan?.id ?? null}
                    onSelect={(planId) =>
                      setSelectedPlan(
                        plans.find((p) => p.id === planId) ?? null,
                      )
                    }
                  />

                  <Button
                    onClick={handleContinue}
                    disabled={!selectedPlan}
                    className="w-full mt-6 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-semibold py-6 text-base disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    Continuar
                  </Button>
                </>
              ) : (
                // Sin precios en la base de datos: se ofrece el contacto directo
                <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 text-sm text-zinc-400">
                  <p className="mb-4">
                    Este beat todavía no tiene licencias a la venta en línea.
                    Escríbeme y lo cuadramos.
                  </p>
                  <Button
                    asChild
                    className="bg-amber-400 hover:bg-amber-300 text-zinc-950 font-semibold"
                  >
                    <Link
                      href={getWhatsappUrl(
                        `Hola IBRATT, me interesa el beat "${beat.name}".`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Escribir por WhatsApp
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

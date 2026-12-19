import { BeatLicensePlan } from "../core";
import { cn, formatPrice } from "@/lib/utils";
import { Check } from "lucide-react";

// Mapa de estilos visuales para cada tipo de badge de licencia
const BADGE_STYLES: Record<string, string> = {
  Popular: "bg-amber-400/10 text-amber-400 border-amber-400/20",
  "Best Value": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Exclusive: "bg-zinc-800 text-zinc-400 border-zinc-700",
};

type LicenseSelectorProps = {
  plans: BeatLicensePlan[];
  selectedPlanId: string | null;
  onSelect: (planId: string) => void;
};

/**
 * LicenseSelector
 * Lista de planes de licencia seleccionables para un beat.
 * Cada plan muestra: radio button, nombre, badge opcional, features y precio.
 */
export function LicenseSelector({
  plans,
  selectedPlanId,
  onSelect,
}: LicenseSelectorProps) {
  return (
    <div className="space-y-3">
      {plans.map((plan) => {
        // Determina si este plan es el actualmente seleccionado
        const isSelected = selectedPlanId === plan.id;

        return (
          <button
            key={plan.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(plan.id)}
            className={cn(
              "w-full h-fit text-left rounded-xl border p-4 transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/50",
              // Cambia estilo del borde y fondo según si está seleccionado
              isSelected
                ? "border-amber-400/50 bg-amber-400/5"
                : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-zinc-900",
            )}
          >
            <div className="flex items-start justify-between gap-4">
              {/* Lado izquierdo: radio button, nombre, badge y lista de features */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2.5 mb-2.5">
                  {/* Radio button visual personalizado */}
                  <div
                    className={cn(
                      "w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors duration-200",
                      isSelected
                        ? "border-amber-400 bg-amber-400"
                        : "border-zinc-700",
                    )}
                  >
                    {/* Punto interior del radio button, visible solo cuando está seleccionado */}
                    {isSelected && (
                      <div className="w-1.5 h-1.5 rounded-full bg-zinc-950" />
                    )}
                  </div>

                  <span className="font-medium text-zinc-100 text-sm">
                    {plan.label}
                  </span>

                  {/* Badge condicional (Popular, Best Value, Exclusive, etc.) */}
                  {plan.badge && (
                    <span
                      className={cn(
                        "text-[10px] tracking-wider uppercase font-medium px-2 py-0.5 rounded-md border",
                        // Usa el estilo del mapa o un fallback genérico si el badge no está definido
                        BADGE_STYLES[plan.badge] ??
                          "bg-zinc-800 text-zinc-400 border-zinc-700",
                      )}
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                {/* Grid de features incluidas en el plan */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 pl-6">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-1.5">
                      {/* Ícono de check, resaltado en amber si el plan está seleccionado */}
                      <Check
                        className={cn(
                          "w-3 h-3 shrink-0",
                          isSelected ? "text-amber-400" : "text-zinc-700",
                        )}
                      />
                      <span className="text-xs text-zinc-500">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lado derecho: precio del plan */}
              <div className="text-right shrink-0">
                <span
                  className={cn(
                    "text-xl font-semibold transition-colors duration-200",
                    isSelected ? "text-amber-400" : "text-zinc-400",
                  )}
                >
                  {formatPrice(plan.price)}
                </span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

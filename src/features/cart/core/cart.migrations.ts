import type { PricingPlan } from "@/features/checkout/store/checkout.store";
import type { CartItem, PersistedCart } from "./cart.types";

// Versión del formato guardado en localStorage. Súbela cada vez que cambie CartItem.
export const CART_STORAGE_VERSION = 1;

function isPlan(value: unknown): value is PricingPlan {
  if (!value || typeof value !== "object") return false;
  const plan = value as Partial<PricingPlan>;
  return (
    typeof plan.id === "string" &&
    typeof plan.label === "string" &&
    typeof plan.price === "number" &&
    Array.isArray(plan.features)
  );
}

/**
 * Migra el carrito guardado en versiones anteriores.
 * v0 → v1: `licenseId` (que en realidad guardaba el plan completo) pasa a `plan`,
 * se agrega `cover` y se elimina `price` (vive dentro de plan).
 * Lo que no se pueda migrar se descarta en vez de corromper el estado.
 */
export function migrateCart(
  persisted: unknown,
  version: number,
): PersistedCart {
  const rawItems = (persisted as { items?: unknown } | null)?.items;
  if (!Array.isArray(rawItems)) return { items: [] };

  if (version === 0) {
    const items = rawItems.flatMap((raw): CartItem[] => {
      const item = raw as {
        productId?: unknown;
        name?: unknown;
        licenseId?: unknown;
      };
      if (typeof item.productId !== "string" || !isPlan(item.licenseId)) {
        return [];
      }
      return [
        {
          productId: item.productId,
          name: typeof item.name === "string" ? item.name : "Beat",
          cover: "",
          plan: item.licenseId,
        },
      ];
    });
    return { items };
  }

  return { items: rawItems as CartItem[] };
}

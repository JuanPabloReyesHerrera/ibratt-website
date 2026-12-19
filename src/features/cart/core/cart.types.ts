import type { PricingPlan } from "@/features/checkout/store/checkout.store";

export type CartItem = {
  productId: string;
  name: string;
  cover: string;
  // Licencia elegida con el precio que se mostró al usuario
  plan: PricingPlan;
};

export type PersistedCart = {
  items: CartItem[];
};

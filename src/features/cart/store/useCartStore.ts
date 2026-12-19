import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "../core/cart.types";
import { CART_STORAGE_VERSION, migrateCart } from "../core/cart.migrations";

export type { CartItem } from "../core/cart.types";

type CartStore = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
  total: () => number;
  count: () => number;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      // Un beat solo puede estar una vez: elegir otra licencia reemplaza la anterior
      addItem: (item) =>
        set((state) => ({
          items: [
            ...state.items.filter((i) => i.productId !== item.productId),
            item,
          ],
        })),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        })),
      clear: () => set({ items: [] }),
      total: () => get().items.reduce((sum, i) => sum + i.plan.price, 0),
      count: () => get().items.length,
    }),
    {
      name: "ibratt-cart",
      // version + migrate: evita corromper carritos viejos al cambiar CartItem
      version: CART_STORAGE_VERSION,
      migrate: migrateCart,
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

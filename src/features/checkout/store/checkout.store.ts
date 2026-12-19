import { create } from "zustand";

// ─── Product types (escalable) ────────────────────────────────────────────────
export type ProductType = "beat" | "sample_pack" | "service";

export type ProductItem = {
  id: string;
  type: ProductType;
  title: string;
  subtitle?: string; // "by Ibratt" | "Producer Pack Vol.1"
  coverUrl?: string;
  audioUrl?: string;
  metadata: Record<string, string>; // { bpm: '140', key: 'Am' } | { tracks: '24', format: 'WAV' }
};

// ─── Pricing plans (reemplaza LicenseType — funciona para beats, packs y servicios) ──
export type PricingPlan = {
  id: string;
  label: string;
  price: number;
  badge?: string; // "Popular" | "Best Value" | "Exclusive"
  features: string[];
  isExclusive?: boolean;
  deliverables?: string[]; // Archivos que recibe el usuario
};

// ─── Checkout flow ─────────────────────────────────────────────────────────────
export type CheckoutStep = "summary" | "auth" | "payment" | "confirmation";
export type AuthMode = "login" | "signup";

export type Order = {
  id: string;
  product: ProductItem;
  plan: PricingPlan;
  userEmail: string;
  total: number;
  createdAt: Date;
};

// ─── Store ─────────────────────────────────────────────────────────────────────
type CheckoutStore = {
  product: ProductItem | null;
  selectedPlanId: string | null;
  currentStep: CheckoutStep;
  authMode: AuthMode;
  order: Order | null;

  setProduct: (product: ProductItem) => void;
  setSelectedPlan: (planId: string) => void;
  setStep: (step: CheckoutStep) => void;
  setAuthMode: (mode: AuthMode) => void;
  setOrder: (order: Order) => void;
  clearCheckout: () => void;
};

export const useCheckoutStore = create<CheckoutStore>((set) => ({
  product: null,
  selectedPlanId: null,
  currentStep: "summary",
  authMode: "signup",
  order: null,

  setProduct: (product) => set({ product }),
  setSelectedPlan: (planId) => set({ selectedPlanId: planId }),
  setStep: (step) => set({ currentStep: step }),
  setAuthMode: (mode) => set({ authMode: mode }),
  setOrder: (order) => set({ order }),
  clearCheckout: () =>
    set({
      product: null,
      selectedPlanId: null,
      currentStep: "summary",
      authMode: "signup",
      order: null,
    }),
}));

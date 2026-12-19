import type { PricingPlan } from "@/features/checkout/store/checkout.store";
import type { Beat, LicenseSlug } from "./beat.types";

// Información descriptiva de cada licencia.
// El PRECIO no vive aquí: sale de la base de datos (beat_licenses) para cada beat.
export type BeatLicenseInfo = Omit<PricingPlan, "price"> & { id: LicenseSlug };

export const BEAT_LICENSE_INFO: BeatLicenseInfo[] = [
  {
    id: "basic",
    label: "Basic MP3",
    features: ["MP3 320kbps", "100K streams", "2,500 copias", "No exclusivo"],
    deliverables: ["beat.mp3"],
  },
  {
    id: "premium",
    label: "Premium WAV",
    badge: "Popular",
    features: [
      "WAV sin pérdida",
      "500K streams",
      "25,000 copias",
      "Stems disponibles",
    ],
    deliverables: ["beat.wav", "beat.mp3"],
  },
  {
    id: "exclusive",
    label: "Exclusive Rights",
    badge: "Exclusive",
    features: [
      "Derechos exclusivos",
      "Streams ilimitados",
      "Copias ilimitadas",
      "Beat retirado del catálogo",
    ],
    deliverables: ["beat.wav", "beat.mp3", "stems.zip", "stems_trackout.zip"],
    isExclusive: true,
  },
];

export type BeatLicensePlan = BeatLicenseInfo & { price: number };

/**
 * Planes disponibles para un beat: la info de BEAT_LICENSE_INFO + el precio de la DB.
 * Una licencia sin precio en la base de datos no se ofrece.
 */
export function getBeatLicensePlans(
  beat: Pick<Beat, "licenses">,
): BeatLicensePlan[] {
  return BEAT_LICENSE_INFO.flatMap((info) => {
    const license = beat.licenses.find((l) => l.slug === info.id);
    return license ? [{ ...info, price: license.price }] : [];
  });
}

export function isLicenseSlug(value: unknown): value is LicenseSlug {
  return BEAT_LICENSE_INFO.some((info) => info.id === value);
}

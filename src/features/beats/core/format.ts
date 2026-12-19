import { formatPrice } from "@/lib/utils";
import type { Beat } from "./beat.types";

// Etiqueta del botón de compra en listas: precio de la licencia básica o "Ver"
export function getBuyLabel(beat: Pick<Beat, "price">): string {
  const price = Number(beat.price);
  return Number.isFinite(price) && price > 0 ? formatPrice(price) : "Ver";
}

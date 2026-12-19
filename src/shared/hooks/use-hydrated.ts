import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * false en el servidor y en el primer render de hidratación, true después.
 * Sirve para leer estado que solo existe en el navegador (localStorage)
 * sin provocar errores de hidratación.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

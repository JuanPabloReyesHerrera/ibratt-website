# cart

**Recibe:** productos con su plan de precio.
**Entrega:** el carrito persistido en `localStorage`, con versión y migraciones.
**Cómo se prueba:** `pnpm exec vitest run src/features/cart`.
**Cuándo:** al agregar un beat desde el catálogo y en el checkout.
**Dependencias:** `zustand`; tipos de `checkout/store`.
**Chat:** CHECKOUT (se abre desde `src/features/checkout`; ver su `CLAUDE.md` y `CHECKOUT.md`).

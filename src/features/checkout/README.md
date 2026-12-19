# checkout

**Recibe:** los ítems del carrito y el correo del usuario.
**Entrega:** el flujo de pedido y el mensaje de WhatsApp con el detalle del pedido.
**Cómo se prueba:** `pnpm exec vitest run src/features/checkout`; el flujo, a mano en `/checkout`.
**Cuándo:** en `/checkout`.
**Dependencias:** `zustand`; features `cart` y `auth`; `config/site.ts`.
**Chat:** CHECKOUT.

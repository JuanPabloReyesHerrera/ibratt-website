# CHECKOUT

## 1. Resumen para el proyecto
- Carrito en Zustand persistido en `localStorage` con versión y migraciones.
- Flujo de pedido: resumen, cuenta (login o registro con los formularios de AUTH), pedido por WhatsApp con mensaje armado (`buildOrderMessage`) y confirmación.
- No hay cobro en línea: Stripe no acepta cuentas de Colombia; la pasarela está por elegir.
- Estado: funcional según el código; escrito el 2026-12-03 leyendo el código, **sin correr pruebas**.

## 2. Contrato
- `useCartStore` (carrito), `CartItem`, `PersistedCart`, `CART_STORAGE_VERSION`, `migrateCart`.
- `useCheckoutStore`, `ProductType` (`beat` | `sample_pack` | `service`), `ProductItem`, `PricingPlan`, `CheckoutStep`, `AuthMode`, `Order`.
- `buildOrderMessage(items: CartItem[], email: string): string`.
- Componentes: `Checkout({ userEmail })`, `CheckoutAuthStep`, `WhatsappOrderStep`, `OrderConfirmation`, `ProductSummaryCard`.

## 3. Independencia
- `core/` (mensaje y migraciones) es puro y se prueba solo.
- Depende de AUTH (formularios) y de `src/config/site.ts` (WhatsApp).

## 4. Lo que necesita de otros chats
- AUTH: `LoginForm`, `SignUpForm`.
- BASE: `getWhatsappUrl` en `config/site.ts`.
- Lo usan BEATS (`useCartStore`, `PricingPlan`).
- **Decisión de producto abierta:** pasarela de pago y cómo se entregan los archivos tras la compra.

## 5. Estado y pendientes
- Pruebas existentes: `checkout/core/order-message.test.ts`, `cart/core/cart.migrations.test.ts`. **No se han corrido en esta revisión.**
- Pendiente: descargas tras la compra (TODO en `order-confirmation.tsx`; existe `DownloadButton` en `shared`).

## 6. Instrucciones del orquestador (pendientes)
_Ninguna. Juan Pablo todavía no ha pedido trabajo en este módulo._

## 7. Informe para el orquestador
_Sin informes todavía._

## 8. Registro de cambios
- 2026-12-03 · Creado por el ORQUESTADOR leyendo el código · `CLAUDE.md`, `CHECKOUT.md`, `README.md`, `../cart/README.md` · sin pruebas.

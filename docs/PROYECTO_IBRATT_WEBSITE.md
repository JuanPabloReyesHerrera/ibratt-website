# ibratt-website · Panorama del proyecto

_Lo mantiene el ORQUESTADOR. Consolida los «Resumen para el proyecto» de cada chat. Última consolidación: 2026-12-03._

## Qué es
Portafolio y tienda de beats del productor IBRATT: catálogo con filtros y reproductor persistente, carrito y pedido (hoy por WhatsApp), cuentas con roles (artista y productor), paneles privados y formulario de contacto.

## Resúmenes por chat
_Cada chat debe confirmar el suyo contra el código. Esto se escribió leyendo el código el 2026-12-03, sin correr pruebas._

- **BEATS:** catálogo leído de Supabase (`getBeats`, `getBeatById`), mapeo de filas a `Beat`, filtros por género, key y BPM, licencias basic/premium/exclusive. Pruebas en filtros, keys, mapper y validación de nombres de archivo.
- **PLAYER:** reproductor global con WaveSurfer (vista colapsada, expandida y drawer en móvil); estado en `usePlayerStore`.
- **AUTH:** registro, login, Google, recuperación de contraseña, roles `artist`/`producer` en `profiles`, guardas `getSession`/`requireRole`.
- **CHECKOUT:** carrito persistido con migraciones y pedido por WhatsApp (`buildOrderMessage`). Las descargas reales tras la compra están pendientes (TODO en `order-confirmation.tsx`).
- **CONTACT:** formulario con Zod y envío con Resend (`sendContactEmail`).
- **PORTALS:** panel del artista (maquetas del bucket privado `artist-demos`, masters, próximos lanzamientos con datos de ejemplo) y del productor (tabla del catálogo).
- **BASE:** layout, inicio, navegación, clientes de Supabase, Drizzle, `siteConfig`, shadcn y componentes compartidos.

## Pendientes que cruzan chats
- Imports entre features que no pasan por `index.ts` y dependencia circular `beats ↔ audio-player`.
- Tipos de checkout (`ProductItem`, `PricingPlan`) viven en `checkout/store` y los usan `beats` y `cart`.
- Descargas tras la compra: `DownloadButton` en `shared` y TODO en el checkout.

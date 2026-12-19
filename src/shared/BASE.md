# BASE

## 1. Resumen para el proyecto
- Layout raíz, página de inicio (hero, Spotify, YouTube, sección de beats), navegación de escritorio y móvil con la cuenta del usuario.
- Infraestructura: clientes de Supabase, middleware de sesión, Drizzle (`profiles`), `siteConfig`, shadcn, providers de tema y touch.
- Componentes compartidos: `BuyButton`, `DownloadButton`, `ControlButtons`, `SocialMediaButtons`, `Overlay`, `LoadingSkeleton`, `BackGroundImage`, `HeaderBack`.
- Estado: funcional según el código; escrito el 2026-12-03 leyendo el código, **sin correr pruebas**.

## 2. Contrato
- `createClient()` en `lib/supabase/client.ts` (navegador) y `lib/supabase/server.ts` (servidor); `updateSession(request)` en `lib/supabase/middleware.ts`.
- `profiles` y `roleEnum` (Drizzle).
- `siteConfig`, `SiteConfig`, `getWhatsappUrl(message?)`, `SOCIAL_MEDIA_CONFIG`.
- `cn`, `formatPrice(amount, currency = "USD")`, `formatDuration(seconds)`.
- Exportaciones de `shared/components`, `shared/store`, `features/home`, `features/nav-bar/components`.

## 3. Independencia
- No depende de features de negocio, salvo `home` (usa `beats`) y `nav-bar` (usa `auth`).

## 4. Lo que necesita de otros chats
- BEATS: `BeatList` y demás para el inicio.
- AUTH: `getSession`, roles y `SignOutButton` para la navegación.

## 5. Estado y pendientes
- El middleware de Next 16 es `src/proxy.ts` (llama a `updateSession`); el antiguo `src/_middleware.ts` se borró en los cambios sin commit.
- Pendiente: decidir si las piezas de `shared/` que solo usa el artista se mueven a `features/artist`.

## 6. Instrucciones del orquestador (pendientes)
_Ninguna. Juan Pablo todavía no ha pedido trabajo en este módulo._

## 7. Informe para el orquestador
_Sin informes todavía._

## 8. Registro de cambios
- 2026-12-03 · Creado por el ORQUESTADOR leyendo el código · `CLAUDE.md`, `BASE.md`, `README.md`, `../features/home/README.md`, `../features/nav-bar/README.md` · sin pruebas.

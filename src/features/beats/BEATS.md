# BEATS

## 1. Resumen para el proyecto
- Catálogo de beats desde Supabase (tabla `beats` con géneros, moods y licencias; portadas en bucket público `beats-cover`, mp3 en `beats-mp3`).
- Listado con filtros por género, key y rango de BPM; ficha en `(store)/beats/[id]`; selector de licencia y botón de compra que agrega al carrito.
- Estado: funcional según el código; contenido escrito el 2026-12-03 leyendo el código, **sin correr pruebas**.

## 2. Contrato
- `getBeats(): Promise<Beat[]>` y `getBeatById(id): Promise<Beat | null>` (con `cache`), en `db/beats.queries.ts`.
- `mapBeat(row: BeatRow): Beat` en `db/beats.mapper.ts`.
- `filterBeats(beats, params: BeatsFilterParams): Beat[]`, `getGenreOptions`, `getKeyOptions`, `getBpmBounds`, `isFiltering`, `EMPTY_FILTERS`.
- `normalizeKey`, `compareKeys`; `getBuyLabel`; `getBeatLicensePlans`, `isLicenseSlug`, `BEAT_LICENSE_INFO`.
- `parseBeatValidation(nombreArchivo)` en `validators/`.
- Componentes exportados: `BeatList`, `BeatsFilter`, `UsagePolicies`, `BeatPlaying`, `LicenseSelector`.

## 3. Independencia
- Depende de Supabase (`@/lib/supabase`), de `audio-player` (estado de reproducción), de `cart` (agregar al carrito) y de `checkout/store` (`PricingPlan`).
- La lógica de `core/` es pura y se prueba sola con Vitest.

## 4. Lo que necesita de otros chats
- PLAYER: `usePlayerStore`.
- CHECKOUT: `useCartStore`, `PricingPlan`.
- BASE: clientes de Supabase.

## 5. Estado y pendientes
- Pruebas existentes: `core/filter-beats.test.ts`, `core/music-keys.test.ts`, `db/beats.mapper.test.ts`, `validators/beat.schemas.test.ts`. **No se han corrido en esta revisión.**
- Pendiente: imports profundos hacia `cart` y `checkout` (ver Trampas en `CLAUDE.md`).

## 6. Instrucciones del orquestador (pendientes)
_Ninguna. Juan Pablo todavía no ha pedido trabajo en este módulo._

## 7. Informe para el orquestador
_Sin informes todavía._

## 8. Registro de cambios
- 2026-12-03 · Creado por el ORQUESTADOR leyendo el código · `CLAUDE.md`, `BEATS.md`, `README.md` · sin pruebas.

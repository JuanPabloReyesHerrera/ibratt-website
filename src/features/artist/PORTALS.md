# PORTALS

## 1. Resumen para el proyecto
- `/artist`: maquetas del artista desde el bucket privado `artist-demos` (URLs firmadas de 1 hora), masters y próximos lanzamientos con aprobación de versiones. Masters y lanzamientos usan datos de ejemplo.
- `/producer`: tabla del catálogo de beats.
- Estado: parcial según el código; escrito el 2026-12-03 leyendo el código, **sin probar**.

## 2. Contrato
- `getSongDemos(): Promise<SongDemo[]>` en `artist/db/demos.queries.ts`.
- `ARTIST_DEMOS_BUCKET = "artist-demos"`, `DEMO_URL_EXPIRES_IN = 3600`.
- Componentes: `MySongDemos`, `MyMasters`, `MyNextReleases` (artist); `CatalogTable({ beats })` (producer).

## 3. Independencia
- Depende de AUTH (guardas), PLAYER (reproducir maquetas), BEATS (`Beat` en la tabla del productor) y de tipos y stores en `shared/`.

## 4. Lo que necesita de otros chats
- AUTH: `requireRole`.
- PLAYER: `usePlayerStore`.
- BEATS: `Beat`.
- BASE: `shared/types` (`master`, `reales`, `song-demo`), `shared/store` (`my-next-releases-store`), `lib/mock-data.ts`.
- **Decisión de producto abierta:** de dónde salen los masters y los próximos lanzamientos reales.

## 5. Estado y pendientes
- Sin pruebas automáticas.
- Pendientes: datos reales para masters y lanzamientos; modal de feedback.

## 6. Instrucciones del orquestador (pendientes)
_Ninguna. Juan Pablo todavía no ha pedido trabajo en este módulo._

## 7. Informe para el orquestador
_Sin informes todavía._

## 8. Registro de cambios
- 2026-12-03 · Creado por el ORQUESTADOR leyendo el código · `CLAUDE.md`, `PORTALS.md`, `README.md`, `../producer/README.md` · sin pruebas.

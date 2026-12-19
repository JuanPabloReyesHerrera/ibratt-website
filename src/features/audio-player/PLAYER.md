# PLAYER

## 1. Resumen para el proyecto
- Reproductor global que no se corta al navegar, con forma de onda (WaveSurfer) y drawer en móvil.
- Lo usan BEATS (catálogo) y PORTALS (maquetas del artista) a través de `usePlayerStore`.
- Estado: funcional según el código; escrito el 2026-12-03 leyendo el código, **sin probar**.

## 2. Contrato
- `usePlayerStore` (Zustand): pista actual, cola y controles de reproducción. _Campos exactos por confirmar contra el código._
- Componentes: `WaveSurferForm`, `ColapsedAudioPlayer`, `ExpandedAudioPlayer({ wavesurfer })`, `DrawerAudioPlayer({ beats })`.

## 3. Independencia
- Depende de `beats` (tipo `Beat`, `BeatCover`) y de `wavesurfer.js`, `vaul`.

## 4. Lo que necesita de otros chats
- BEATS: tipo `Beat` y `BeatCover`.

## 5. Estado y pendientes
- Sin pruebas automáticas.
- Pendiente: `index.ts` público y cortar la dependencia circular con `beats` (requiere acordarlo con BEATS).

## 6. Instrucciones del orquestador (pendientes)
_Ninguna. Juan Pablo todavía no ha pedido trabajo en este módulo._

## 7. Informe para el orquestador
_Sin informes todavía._

## 8. Registro de cambios
- 2026-12-03 · Creado por el ORQUESTADOR leyendo el código · `CLAUDE.md`, `PLAYER.md`, `README.md` · sin pruebas.

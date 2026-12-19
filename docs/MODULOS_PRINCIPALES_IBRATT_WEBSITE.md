# ibratt-website · Chats principales

_Lo mantiene el ORQUESTADOR._

## Convención
- Cada chat principal tiene nombre en MAYÚSCULAS y es una sesión de Claude Code con ese nombre, abierta desde su carpeta.
- En su carpeta tiene `CLAUDE.md` (instrucciones de la sesión, importa `@<NOMBRE>.md`), `<NOMBRE>.md` (contexto) y `README.md` (recibe, entrega, cómo se prueba, dependencias).
- Las carpetas que pertenecen a un chat pero no son su carpeta de arranque solo tienen `README.md` que apunta al chat.
- El ORQUESTADOR vive en la raíz; su contexto es el `CLAUDE.md` de la raíz y esta carpeta `docs/`.
- En el Project de claude.ai las copias van en `claude/` con el mismo nombre de archivo. El repo es la fuente de verdad.
- Claude Code guarda las sesiones por carpeta: si se renombra la carpeta de un chat, su sesión se crea de nuevo y el contexto se recupera de su `.md`.

## Registro

| Chat | Carpeta de arranque | Otras carpetas | Abrir | Creado |
|---|---|---|---|---|
| ORQUESTADOR | `.` | `docs/`, `.vscode/` | `claude -n ORQUESTADOR` · `claude --resume ORQUESTADOR` | 2026-12-03 |
| BEATS | `src/features/beats` | — | `claude -n BEATS` · `claude --resume BEATS` | 2026-12-03 |
| PLAYER | `src/features/audio-player` | — | `claude -n PLAYER` · `claude --resume PLAYER` | 2026-12-03 |
| AUTH | `src/features/auth` | `src/app/(auth)`, `src/app/auth` | `claude -n AUTH` · `claude --resume AUTH` | 2026-12-03 |
| CHECKOUT | `src/features/checkout` | `src/features/cart`, `src/app/(store)/checkout` | `claude -n CHECKOUT` · `claude --resume CHECKOUT` | 2026-12-03 |
| CONTACT | `src/features/contact` | `src/app/(public)/contact` | `claude -n CONTACT` · `claude --resume CONTACT` | 2026-12-03 |
| PORTALS | `src/features/artist` | `src/features/producer`, `src/app/(protected)` | `claude -n PORTALS` · `claude --resume PORTALS` | 2026-12-03 |
| BASE | `src/shared` | `src/lib`, `src/config`, `src/components`, `src/app` (resto), `src/features/home`, `src/features/nav-bar`, `supabase/`, `public/` | `claude -n BASE` · `claude --resume BASE` | 2026-12-03 |

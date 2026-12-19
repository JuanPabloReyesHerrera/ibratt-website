# beats

**Recibe:** filas de Supabase (`beats` + géneros, moods, licencias) y los filtros del usuario.
**Entrega:** `Beat[]` filtrados, ficha de un beat, planes de licencia y los componentes del catálogo.
**Cómo se prueba:** `pnpm exec vitest run src/features/beats`.
**Cuándo:** en `/beats`, `/beats/[id]` y en la sección de beats del inicio.
**Dependencias:** `@supabase/ssr`, `zod`, `zustand`; features `audio-player`, `cart`, `checkout`.
**Chat:** BEATS.

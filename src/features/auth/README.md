# auth

**Recibe:** datos de los formularios (correo, contraseña), el callback de Google y los links de confirmación.
**Entrega:** sesión de Supabase, rol del usuario y guardas para rutas protegidas.
**Cómo se prueba:** `pnpm exec vitest run src/features/auth`; el flujo completo, a mano contra el proyecto de Supabase.
**Cuándo:** en `/login`, `/signup`, `/forgot-password`, `/update-password`, `/auth/*`, el checkout y los paneles.
**Dependencias:** `@supabase/ssr`, `@supabase/supabase-js`, `drizzle-orm`, `zod`, `react-hook-form`.
**Chat:** AUTH.

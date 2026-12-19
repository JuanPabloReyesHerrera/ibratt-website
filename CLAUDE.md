# ibratt-website · ORQUESTADOR

Este archivo lo cargan **todas** las sesiones de Claude Code del repo. Si la sesión arrancó en la raíz, eres el chat **ORQUESTADOR**.

## Quién trabaja aquí y cómo
- Juan Pablo, desarrollador. Responde y documenta en español; comentarios del código en español (salvo líneas de import).
- Quiere opciones con la información en bruto, no una sola recomendación. Di con honestidad qué se probó y qué no.
- Señala de inmediato los errores de lógica o sintaxis que veas. Nada de sobreingeniería: lo simple, salvo que la complejidad esté justificada.

## Chats principales

| Chat | Carpeta donde se abre | Alcance | Doc | Estado |
|---|---|---|---|---|
| ORQUESTADOR | raíz | `CLAUDE.md`, `docs/`, `.vscode/`, coordinación | este archivo | creado 2026-12-03 |
| BEATS | `src/features/beats` | esa carpeta | `BEATS.md` | creado 2026-12-03 |
| PLAYER | `src/features/audio-player` | esa carpeta | `PLAYER.md` | creado 2026-12-03 |
| AUTH | `src/features/auth` | esa carpeta + `src/app/(auth)`, `src/app/auth` | `AUTH.md` | creado 2026-12-03 |
| CHECKOUT | `src/features/checkout` | `features/checkout` + `features/cart` + `src/app/(store)/checkout` | `CHECKOUT.md` | creado 2026-12-03 |
| CONTACT | `src/features/contact` | esa carpeta + `src/app/(public)/contact` | `CONTACT.md` | creado 2026-12-03 |
| PORTALS | `src/features/artist` | `features/artist` + `features/producer` + `src/app/(protected)` | `PORTALS.md` | creado 2026-12-03 |
| BASE | `src/shared` | `shared`, `lib`, `config`, `components`, `app` (lo no asignado), `features/home`, `features/nav-bar`, `supabase/`, `public/` | `BASE.md` | creado 2026-12-03 |

Abrir un chat: `claude -n <NOMBRE>` la primera vez y `claude --resume <NOMBRE>` después, desde su carpeta. O Cmd+Shift+P → «Tasks: Run Task» (ver `.vscode/tasks.json`).

## Estado actual y siguiente paso
_Actualizado 2026-12-03 por el ORQUESTADOR._
- Se montó el flujo modular híbrido: `CLAUDE.md` + `<NOMBRE>.md` + `README.md` por chat, `docs/` y `.vscode/tasks.json`. **No se tocó código.**
- En `main` hay **~107 archivos con cambios sin commit** encima de `65429cf chore: respaldo antes de correcciones con CLAUDE` (incluye el paso de `public/my-ref/` a `private/my-ref/`). Conviene hacer commit antes de abrir tandas, para que cada chat parta de un estado limpio.
- **No hay tandas abiertas.** Juan Pablo todavía no ha pedido trabajo: los chats solo tienen su contexto. Cuando pida algo, el ORQUESTADOR lo convierte en la tanda 1.
- Antes de la primera tanda, cada chat debería confirmar su `<NOMBRE>.md` contra el código (se escribió sin correr pruebas).
- **Preguntas abiertas para Juan Pablo:** ¿modo subagentes o abre él cada chat? ¿Las tandas van a una rama o a `main`?

## Cómo trabaja el ORQUESTADOR
- **Coordina y no escribe código de módulos** salvo que Juan Pablo lo pida. Pide trabajo escribiendo «Instrucciones del orquestador (pendientes)» en el `.md` de cada chat, con casillas.
- **Tandas numeradas** con tabla aquí (paso, chat, qué hace, a quién espera). En paralelo solo chats con carpetas distintas que no dependen uno del otro.
- **Subagentes (solo si Juan Pablo lo autoriza):** un `Agent` por chat con el encargo: «Eres el chat `<NOMBRE>`. Lee el `CLAUDE.md` de la raíz, el de tu carpeta y tu `<NOMBRE>.md`. Tu alcance es tu carpeta. Al terminar marca casillas, añade filas al registro de cambios y escribe el Informe para el orquestador. No hagas commits ni edites otras carpetas. Si una decisión es de Juan Pablo, detente y escríbela como pregunta.» `Workflow` solo si Juan Pablo lo pide.
- **Revisión:** lee cada informe y lo verifica él mismo (pruebas, lint, tipos, la app en `localhost`). Luego lo marca como revisado y escribe la tanda siguiente.
- **Decisiones:** las técnicas (rutas, estructura interna, librerías, formatos internos) las toma el ORQUESTADOR, con fecha, y las cuenta en el resumen. Las de producto (qué hace la tienda, cómo se ve, precios, pagos, qué se publica, dónde quedan los datos, costos) se preguntan a Juan Pablo, juntas. Los subagentes no deciden: preguntan.
- **«Revisa» o «ya está»:** `git status`, `git log`, `pnpm test --run`, `pnpm lint`, `pnpm exec tsc --noEmit` y las casillas de cada `.md`. Luego cuenta qué se comprobó y qué no.
- **Commits:** solo cuando Juan Pablo los pide; preguntar si van a rama o a `main`. Si pide solo el mensaje, darlo y recomendar `git add -A` desde la raíz.
- **Notificaciones:** `PushNotification` corto solo cuando necesita una respuesta o termina una tanda larga.
- **Cierre de tanda:** actualizar las tablas de chats, estado y decisiones de este archivo y `docs/`.

## Reglas para todos los chats
- Si la sesión arrancó en la carpeta de un módulo, tu alcance es ese módulo (columna «Alcance» de la tabla). Lo que necesites de otro chat lo escribes como aviso en tu Informe.
- Solo el ORQUESTADOR edita `docs/`, este archivo y `.vscode/`.
- Mantén tu `<NOMBRE>.md` al día (contrato, estado, informe, registro). Cuando cambie, avisa a Juan Pablo para que suba la copia al Project de claude.ai: **el repo es la fuente de verdad**.
- Nada que publique, cobre o envíe correos reales sin probar antes en local y sin autorización explícita. Una acción sin backend avisa (por ejemplo `notAvailable`) en vez de fallar en silencio.
- Los `CLAUDE.md` se cargan al arrancar la sesión: un cambio hecho por otro chat no se ve hasta retomarla.

## Límite de carpeta
- Fuera de `~/Documents/claude/ibratt-website/` no se crea, cambia ni borra nada. Leer fuera sí se puede.
- **Nada de instalaciones globales** (`brew`, `npm -g`, `pnpm add -g`, `/Applications`). Lo que haga falta va dentro del repo, en carpetas que no van a Git (`.cache/`).
- **Cachés y temporales dentro del repo.** Todo comando que instale, compile, pruebe o arranque la app empieza con este bloque:

```bash
export ROOT="$(git rev-parse --show-toplevel)"
export TMPDIR="$ROOT/.cache/tmp" XDG_CACHE_HOME="$ROOT/.cache/xdg" XDG_STATE_HOME="$ROOT/.cache/state" \
  npm_config_cache="$ROOT/.cache/npm" npm_config_store_dir="$ROOT/.cache/pnpm-store" \
  NEXT_TELEMETRY_DISABLED=1
mkdir -p "$TMPDIR" "$XDG_CACHE_HOME" "$XDG_STATE_HOME"
```

- **Nunca usar las apps del usuario para probar** (Chrome, Safari, Finder) ni su Papelera. Para pruebas en navegador, un `chrome-headless-shell` dentro del repo con `--user-data-dir` en `.cache/`.
- **Permisos de Claude Code:** `.claude/settings.local.json` (no va a Git) permite solo los comandos concretos que hacen falta.
- Si una herramienta escribe fuera a pesar de esto, se anota en el informe. Si es más que un archivo de configuración pequeño, se detiene y se pregunta.

## Decisiones tomadas (no cambiar sin preguntar)
- 2026-12-03 · Juan Pablo · Chats agrupados en 8 (tabla de arriba). Las carpetas de `src/features/` conservan sus nombres actuales.
- 2026-12-03 · ORQUESTADOR · La app sigue en la raíz (no se mueve a `web/`): es un solo proyecto Next.js, sin backend Python.
- 2026-12-03 · ORQUESTADOR · Puerto de desarrollo fijo **3000**: `.env.local` (`NEXT_PUBLIC_SITE_URL`) y las Redirect URLs de Supabase ya usan 3000. Pasar a 3100 exige cambiar los dos.
- 2026-12-03 · ORQUESTADOR · `.vscode/tasks.json` sí va a Git (el resto de `.vscode/` no); `.cache/` y `.claude/settings.local.json` no van.
- Antes de 2026-12 · Juan Pablo · Pagos: pedido por WhatsApp mientras se elige pasarela, porque Stripe no acepta cuentas registradas en Colombia (`README.md`).
- Antes de 2026-12 · Juan Pablo · Supabase (Auth, Storage, Postgres) + Drizzle. Storage en Supabase en vez de S3 para no sumar dependencias.
- Antes de 2026-12 · Juan Pablo · Tipos de checkout genéricos (`ProductItem`, `PricingPlan`) para vender después sample packs y servicios.
- Antes de 2026-12 · Juan Pablo · Carrito Zustand persistido con `version` + `migrate`; `partialize` solo guarda `items`.
- Antes de 2026-12 · Juan Pablo · WaveSurfer: una sola instancia al montar y `.load()` al cambiar de pista (iOS Safari rompe el AudioContext si se destruye y recrea).
- Antes de 2026-12 · Juan Pablo · La generación de URLs de descarga no valida compras: eso lo hace quien la llama.

## Screaming architecture
- `src/app` solo enruta: páginas delgadas que importan de `src/features`.
- Dirección de dependencias: `app → features → shared/lib/config/components`. Una feature usa a otra **solo por su `index.ts`** (hoy no se cumple en todas: ver «Trampas conocidas» de cada chat).
- Sin carpetas globales nuevas tipo `utils/`, `services/`, `models/`. `src/components/ui` (shadcn) y `src/components/providers` se mantienen como base técnica.
- Lo propio de la marca (nombre, correos, redes, URLs) vive en `src/config/` o en `.env`, no dentro de las features.

| Módulo | Carpeta | Ruta en `app/` | Chat |
|---|---|---|---|
| Catálogo de beats | `features/beats` | `(store)/beats`, `(store)/beats/[id]` | BEATS |
| Reproductor | `features/audio-player` | global en `layout.tsx` | PLAYER |
| Cuentas y roles | `features/auth` | `(auth)/*`, `auth/callback`, `auth/confirm` | AUTH |
| Carrito | `features/cart` | — | CHECKOUT |
| Pedido | `features/checkout` | `(store)/checkout` | CHECKOUT |
| Contacto | `features/contact` | `(public)/contact` | CONTACT |
| Panel del artista | `features/artist` | `(protected)/artist` | PORTALS |
| Panel del productor | `features/producer` | `(protected)/producer` | PORTALS |
| Inicio | `features/home` | `page.tsx` | BASE |
| Navegación | `features/nav-bar` | `layout.tsx` | BASE |

## Stack y comandos
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · shadcn/Radix · Zustand · WaveSurfer.js · vaul · Supabase (Auth, Storage, Postgres) · Drizzle · Zod · Resend · Vitest · Node 24.x · pnpm 10.

```bash
pnpm dev --port 3000      # desarrollo
pnpm lint                 # ESLint
pnpm test --run           # Vitest una sola vez
pnpm exec tsc --noEmit    # tipos
pnpm build                # build de producción
```

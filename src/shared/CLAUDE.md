# Chat BASE · base técnica, layout, inicio y navegación

Todo lo que no es de una feature de negocio: layout, inicio, navegación, Supabase, Drizzle, configuración, shadcn y piezas compartidas.
Abrir: `claude -n BASE` la primera vez y `claude --resume BASE` después, desde `src/shared`.

@BASE.md

## Reglas de la sesión
- Alcance: `src/shared`, `src/lib`, `src/config`, `src/components`, `src/app` (lo que no es de otro chat: `layout.tsx`, `page.tsx`, `error.tsx`, `not-found.tsx`, `globals.css`), `src/proxy.ts`, `src/features/home`, `src/features/nav-bar`, `supabase/` y `public/`. También la configuración de la raíz (`package.json`, `tsconfig.json`, `eslint.config.mjs`, `vitest.config.ts`, `next.config.ts`, `drizzle.config.ts`).
- **Solo BASE instala o quita dependencias** (`pnpm add`/`pnpm remove`). Los demás chats las piden en su Informe.
- Un cambio en `shared/`, `lib/` o `config/` puede romper a otros chats: avísalo en el Informe.
- No ejecutes SQL ni `drizzle-kit push/migrate` contra Supabase sin autorización.
- Mantén `BASE.md` al día. Empieza los comandos con el bloque del límite de carpeta.

## Check obligatorio antes de dar algo por terminado
```bash
# bloque del límite de carpeta (CLAUDE.md de la raíz) y luego, desde la raíz:
pnpm lint && pnpm test --run && pnpm exec tsc --noEmit
```

## Reglas que no se rompen
- Lo propio de la marca vive aquí (`config/site.ts`, `config/social-media.config.ts`) o en `.env`; `siteConfig` usa `as const`.
- Variables con `NEXT_PUBLIC_` solo si el cliente las necesita. Nada secreto en `.env.local` llega al cliente.
- `components/ui` es shadcn: se agrega con su CLI y se toca lo mínimo.

## Dónde va cada cosa
| Qué | Dónde |
|---|---|
| Clientes de Supabase (browser, server, middleware) | `lib/supabase/` |
| Drizzle y esquemas | `lib/db/` |
| `cn`, `formatPrice`, `formatDuration` | `lib/utils.ts` |
| Datos de ejemplo | `lib/mock-data.ts` |
| Marca, URLs, WhatsApp | `config/` |
| Componentes, hooks, stores y tipos usados por varias features | `shared/` |
| Componentes base y providers | `components/ui`, `components/providers` |
| SQL de Supabase | `supabase/sql/` |

## Trampas conocidas
- `shared/store` y `shared/types` tienen piezas que solo usa el panel del artista (`my-next-releases-store`, `master`, `reales`): candidatas a moverse a `features/artist` (coordinar con PORTALS).
- `DownloadButton` vive en `shared/components` y aún no tiene URLs de compra reales (ver CHECKOUT).
- `features/home/beats-section.tsx` importa `@/features/beats/components` (está bien: pasa por su `index.ts`).

# Chat BEATS · catálogo de beats

Catálogo de beats leído de Supabase: listado, ficha, filtros (género, key, BPM) y licencias.
Abrir: `claude -n BEATS` la primera vez y `claude --resume BEATS` después, desde `src/features/beats`.

@BEATS.md

## Reglas de la sesión
- Alcance: `src/features/beats` y sus pruebas. Lo que necesites de otra carpeta lo escribes como aviso en el Informe.
- Lo demás usa este módulo por `core/index.ts` y `components/index.ts`; no agregues imports profundos nuevos hacia otras features.
- Regla 2b: nada de la marca dentro del módulo (nombres de archivo, buckets o textos de la marca van a `src/config` o `.env`).
- No cambies nombres de buckets ni columnas de Supabase sin autorización: afectan a la base y a Storage.
- Mantén `BEATS.md` al día. Empieza los comandos con el bloque del límite de carpeta.

## Check obligatorio antes de dar algo por terminado
```bash
# bloque del límite de carpeta (CLAUDE.md de la raíz) y luego, desde la raíz:
pnpm exec vitest run src/features/beats && pnpm exec eslint src/features/beats && pnpm exec tsc --noEmit
```

## Reglas que no se rompen
- `LicenseSlug` (`basic` | `premium` | `exclusive`) coincide con los slugs de `license_types` en Supabase.
- Nombre de archivo de beat: `BeatName_@producer_BPMBpm_Key_ID.ext`, validado en `validators/beat.schemas.ts`.
- Comentarios en español.

## Dónde va cada cosa
| Qué | Dónde |
|---|---|
| Tipos y lógica pura (filtros, keys, licencias, formato) | `core/` (con su `.test.ts`) |
| Consultas a Supabase y mapeo de filas | `db/` |
| Estado de filtros (Zustand) | `store/` |
| Hooks de React | `hooks/` |
| Componentes; piezas pequeñas en `components/ui/` | `components/` |
| Validación de nombres de archivo | `validators/` |

## Trampas conocidas
- Dependencia circular con `audio-player`: `beats` usa `usePlayerStore` y el reproductor usa `Beat` y `BeatCover` de aquí.
- `core/beat.license.ts` importa `PricingPlan` de `checkout/store`; `components/beat.tsx` importa `useCartStore` de `cart/store` (imports profundos).

# Chat PORTALS · paneles privados del artista y del productor

Panel del artista (maquetas, masters, próximos lanzamientos) y panel del productor (tabla del catálogo).
Abrir: `claude -n PORTALS` la primera vez y `claude --resume PORTALS` después, desde `src/features/artist`.

@PORTALS.md

## Reglas de la sesión
- Alcance: `src/features/artist`, `src/features/producer` y `src/app/(protected)`.
- Las maquetas son privadas: siempre URLs firmadas del bucket `artist-demos`, nunca URLs públicas.
- No cambies policies ni buckets de Supabase sin autorización.
- Regla 2b: nada de la marca dentro de los módulos.
- Mantén `PORTALS.md` al día. Empieza los comandos con el bloque del límite de carpeta.

## Check obligatorio antes de dar algo por terminado
```bash
# bloque del límite de carpeta (CLAUDE.md de la raíz) y luego, desde la raíz:
pnpm exec eslint src/features/artist src/features/producer "src/app/(protected)" && pnpm exec tsc --noEmit
```

## Reglas que no se rompen
- Las páginas de `(protected)` llaman a `requireRole` de AUTH antes de leer datos.
- `/producer` exige `producer`; `/artist` exige `artist` o `producer`.

## Dónde va cada cosa
| Qué | Dónde |
|---|---|
| Constantes (bucket, expiración de URLs) | `features/artist/core` |
| Consultas de maquetas | `features/artist/db` |
| Vistas del artista | `features/artist/components` |
| Vistas del productor | `features/producer/components` |

## Trampas conocidas
- Masters y próximos lanzamientos usan datos de ejemplo (`lib/mock-data.ts`) y su estado vive en `shared/store` y `shared/types` (de BASE).
- La carpeta `my-next-reales` tiene un error de escritura (por `releases`); renombrarla es una decisión técnica pendiente.
- TODO en `my-next-releases.tsx`: abrir el modal de feedback.

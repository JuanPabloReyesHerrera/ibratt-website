# Chat PLAYER · reproductor global

Reproductor persistente con WaveSurfer: vista colapsada, expandida y drawer (vaul) en móvil.
Abrir: `claude -n PLAYER` la primera vez y `claude --resume PLAYER` después, desde `src/features/audio-player`.

@PLAYER.md

## Reglas de la sesión
- Alcance: `src/features/audio-player` y sus pruebas.
- Regla 2b: nada de la marca dentro del módulo.
- Mantén `PLAYER.md` al día. Empieza los comandos con el bloque del límite de carpeta.

## Check obligatorio antes de dar algo por terminado
```bash
# bloque del límite de carpeta (CLAUDE.md de la raíz) y luego, desde la raíz:
pnpm exec vitest run src/features/audio-player && pnpm exec eslint src/features/audio-player && pnpm exec tsc --noEmit
```

## Reglas que no se rompen
- **Una sola instancia de WaveSurfer** creada al montar; al cambiar de pista se usa `.load()`. Destruir y recrear rompe el AudioContext en iOS Safari.
- El avance automático usa una ref (`autoAdvanceRef`), no estado de React.
- La vista colapsada y el drawer no desmontan la instancia de audio.

## Dónde va cada cosa
| Qué | Dónde |
|---|---|
| Estado del reproductor (Zustand) | `store/player-store.ts` |
| Integración con WaveSurfer | `core/wavesurfer-form.tsx` |
| Vistas | `components/` |

## Trampas conocidas
- No tiene `index.ts`; otras features importan `store/player-store` directamente.
- Dependencia circular con `beats` (usa `Beat` y `BeatCover`).
- Sin pruebas automáticas: el comportamiento en iOS Safari se prueba a mano en un iPhone.

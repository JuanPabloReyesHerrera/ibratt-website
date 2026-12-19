# Chat AUTH · cuentas y roles

Registro, login (correo y Google), recuperación de contraseña, roles `artist` y `producer` y guardas de rutas.
Abrir: `claude -n AUTH` la primera vez y `claude --resume AUTH` después, desde `src/features/auth`.

@AUTH.md

## Reglas de la sesión
- Alcance: `src/features/auth`, `src/app/(auth)` y `src/app/auth` (callback y confirm), más sus pruebas.
- No cambies la configuración de Supabase Auth (URLs, plantillas, proveedores) ni el SQL de roles sin autorización: se hace en el panel de Supabase y lo hace Juan Pablo.
- Nunca registres contraseñas, tokens ni secretos en logs.
- Regla 2b: nada de la marca dentro del módulo.
- Mantén `AUTH.md` al día. Empieza los comandos con el bloque del límite de carpeta.

## Check obligatorio antes de dar algo por terminado
```bash
# bloque del límite de carpeta (CLAUDE.md de la raíz) y luego, desde la raíz:
pnpm exec vitest run src/features/auth && pnpm exec eslint src/features/auth && pnpm exec tsc --noEmit
```

## Reglas que no se rompen
- Las redirecciones pasan por `safeNextPath` (evita open redirect; hay prueba).
- El proveedor de auth se usa por la interfaz `IAuthProvider`; Supabase vive en `providers/supabase.provider.ts`.
- `/producer` exige rol `producer`; `/artist` exige `artist` o `producer`.

## Dónde va cada cosa
| Qué | Dónde |
|---|---|
| Server actions | `actions/` |
| Tipos, roles, redirecciones (puro) | `core/` |
| Lectura de `profiles` | `db/` |
| Implementación del proveedor | `providers/` |
| Esquemas Zod de formularios | `schemas/` |
| Sesión y guardas | `auth.guards.ts`, `auth.service.ts` |

## Trampas conocidas
- Si una URL no está en las Redirect URLs de Supabase, Supabase manda al Site URL y el login parece fallar.
- Los links de confirmación solo funcionan en otro dispositivo con las plantillas de email que usan `/auth/confirm` (ver `README.md` de la raíz).
- Sin `index.ts`: `checkout` y `nav-bar` importan componentes y guardas directamente.

# Chat CONTACT · formulario de contacto

Formulario validado con Zod que envía un correo con Resend.
Abrir: `claude -n CONTACT` la primera vez y `claude --resume CONTACT` después, desde `src/features/contact`.

@CONTACT.md

## Reglas de la sesión
- Alcance: `src/features/contact` y `src/app/(public)/contact`.
- **No envíes correos reales para probar** sin autorización.
- Regla 2b: destinatario y remitente vienen de `.env` (`CONTACT_EMAIL`, `CONTACT_FROM_EMAIL`) o de `siteConfig`; nada fijo en el módulo.
- Mantén `CONTACT.md` al día. Empieza los comandos con el bloque del límite de carpeta.

## Check obligatorio antes de dar algo por terminado
```bash
# bloque del límite de carpeta (CLAUDE.md de la raíz) y luego, desde la raíz:
pnpm exec eslint src/features/contact && pnpm exec tsc --noEmit
```

## Reglas que no se rompen
- La validación del servidor usa el mismo `contactSchema` que el formulario.
- `RESEND_API_KEY` nunca llega al cliente (no lleva `NEXT_PUBLIC_`).

## Dónde va cada cosa
| Qué | Dónde |
|---|---|
| Server action de envío | `actions/` |
| Tipos y esquema Zod | `core/` |
| Formulario y tarjetas de canales | `components/` |

## Trampas conocidas
- Sin dominio verificado en Resend, el remitente por defecto (`onboarding@resend.dev`) solo envía al correo de la cuenta de Resend.
- Componentes en PascalCase (`ContactForm.tsx`), a diferencia del resto del repo (kebab-case).
- Sin pruebas automáticas.

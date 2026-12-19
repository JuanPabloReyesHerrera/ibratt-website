# CONTACT

## 1. Resumen para el proyecto
- Formulario de contacto con asunto, validado con Zod y enviado con Resend desde una server action.
- Sección de canales de contacto (`ContactChannelCard`).
- Estado: funcional según el código; escrito el 2026-12-03 leyendo el código, **sin probar**.

## 2. Contrato
- `sendContactEmail(...)` en `actions/contact.actions.ts` (firma exacta por confirmar contra el código).
- `contactSchema`; tipos `ContactSubject`, `ContactFormData`, `ContactFormStatus`, `ContactFormState`, `ContactChannel`.
- Componentes: `ContactSection`, `ContactForm`, `ContactChannelCard`.

## 3. Independencia
- Solo depende de Resend, Zod y la configuración de `.env`/`siteConfig`.

## 4. Lo que necesita de otros chats
- BASE: `siteConfig` y `social-media.config.ts`.

## 5. Estado y pendientes
- Sin pruebas automáticas. Candidata: prueba de `contactSchema`.

## 6. Instrucciones del orquestador (pendientes)
_Ninguna. Juan Pablo todavía no ha pedido trabajo en este módulo._

## 7. Informe para el orquestador
_Sin informes todavía._

## 8. Registro de cambios
- 2026-12-03 · Creado por el ORQUESTADOR leyendo el código · `CLAUDE.md`, `CONTACT.md`, `README.md` · sin pruebas.

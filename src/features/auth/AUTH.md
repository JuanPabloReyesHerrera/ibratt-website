# AUTH

## 1. Resumen para el proyecto
- Cuentas con Supabase Auth (correo + Google), recuperación y cambio de contraseña.
- Roles `artist` y `producer` en la tabla `profiles` (Drizzle: `lib/db/schema/profiles.schema.ts`; SQL en `supabase/sql/roles-y-maquetas.sql`).
- Guardas `getSession` y `requireRole` para los paneles privados.
- Estado: funcional según el código; escrito el 2026-12-03 leyendo el código, **sin correr pruebas**.

## 2. Contrato
- Server actions: `signupAction`, `loginAction`, `signoutAction`, `signInWithGoogleAction`, `requestPasswordResetAction`, `updatePasswordAction`.
- `getSession(): Promise<Session | null>` (con `cache`) y `requireRole(...)` en `auth.guards.ts`; `getAuthService(): Promise<IAuthProvider>`.
- `getUserRole(userId): Promise<UserRole | null>`.
- Puros: `safeNextPath`, `buildCallbackUrl`, `isUserRole`, `getPanelPath`, `USER_ROLES`.
- Componentes: `LoginForm`, `SignUpForm`, `ForgotPasswordForm`, `UpdatePasswordForm`, `GoogleAuthButton`, `SignOutButton`, `AccessDenied`.

## 3. Independencia
- La interfaz `IAuthProvider` separa la lógica del proveedor concreto (Supabase).
- Depende de `@/lib/supabase` y `@/lib/db`.

## 4. Lo que necesita de otros chats
- BASE: clientes de Supabase, Drizzle y middleware (`lib/supabase/middleware.ts`).
- Lo usan CHECKOUT (formularios en el paso de auth), PORTALS (guardas) y BASE (`nav-bar`).

## 5. Estado y pendientes
- Pruebas existentes: `core/redirect.test.ts`. **No se han corrido en esta revisión.**
- Pendiente: `index.ts` público.

## 6. Instrucciones del orquestador (pendientes)
_Ninguna. Juan Pablo todavía no ha pedido trabajo en este módulo._

## 7. Informe para el orquestador
_Sin informes todavía._

## 8. Registro de cambios
- 2026-12-03 · Creado por el ORQUESTADOR leyendo el código · `CLAUDE.md`, `AUTH.md`, `README.md` · sin pruebas.

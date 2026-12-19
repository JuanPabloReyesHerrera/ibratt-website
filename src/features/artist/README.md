# artist

**Recibe:** la sesión del usuario con rol `artist` o `producer` y los archivos del bucket privado `artist-demos`.
**Entrega:** el panel del artista: maquetas con URLs firmadas, masters y próximos lanzamientos.
**Cómo se prueba:** lint y tipos; a mano en `/artist` con una cuenta de rol `artist`.
**Cuándo:** en `/artist`.
**Dependencias:** `@supabase/ssr`; features `auth`, `audio-player`; `shared/types`, `shared/store`.
**Chat:** PORTALS.

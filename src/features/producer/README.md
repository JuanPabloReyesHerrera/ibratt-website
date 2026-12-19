# producer

**Recibe:** la sesión con rol `producer` y el catálogo de beats.
**Entrega:** la tabla del catálogo en el panel del productor.
**Cómo se prueba:** lint y tipos; a mano en `/producer` con una cuenta de rol `producer`.
**Cuándo:** en `/producer`.
**Dependencias:** features `auth`, `beats`.
**Chat:** PORTALS (se abre desde `src/features/artist`; ver su `CLAUDE.md` y `PORTALS.md`).

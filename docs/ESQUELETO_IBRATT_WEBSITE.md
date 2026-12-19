# ibratt-website · Esqueleto del repo

_Lo mantiene el ORQUESTADOR. Estado al 2026-12-03._

```
ibratt-website/
  CLAUDE.md                     ORQUESTADOR
  README.md  .env.example  .gitignore
  .claude/settings.local.json   permisos mínimos (no va a Git)
  .vscode/tasks.json            abre los chats y la app
  .cache/                       cachés y temporales (no va a Git)
  docs/                         PROYECTO_, ESQUELETO_, MODULOS_PRINCIPALES_
  private/my-ref/               maquetas que se suben a Supabase Storage (no va a Git)
  public/                       assets y audio de prueba
  supabase/sql/                 roles-y-maquetas.sql
  src/
    app/                        rutas delgadas: (auth) (protected) (public) (store) auth/
    features/
      beats/          BEATS     components core db hooks store validators
      audio-player/   PLAYER    components core store
      auth/           AUTH      actions components core db providers schemas
      checkout/       CHECKOUT  components core store
      cart/           (CHECKOUT) core store
      contact/        CONTACT   actions components core
      artist/         PORTALS   components core db
      producer/       (PORTALS) components
      home/           (BASE)
      nav-bar/        (BASE)
    shared/           BASE      components hooks store types
    lib/              (BASE)    supabase/ db/ utils mock-data
    config/           (BASE)    site social-media
    components/       (BASE)    ui/ (shadcn) providers/
```

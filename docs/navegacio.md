# Documentació de Navegació

## Mapa de rutes

| Path | Component | Accés |
|------|-----------|-------|
| / | Redirigeix a /cataleg | Públic |
| /cataleg | CatalegPageComponent | Públic |
| /cerca | Cerca | Públic |
| /detall/:id | Detall | Públic |
| /preferits | Preferits | Privat |
| /login | Login | Públic |
| ** | Redirigeix a /cataleg | Públic |

## Configuració

**provideRouter**: configurat a `app.config.ts` amb les rutes definides a `app.routes.ts`.

**RouterOutlet**: afegit a `app.component.html` per renderitzar els components de cada ruta.

**RouterLink**: usat a la navegació per navegar entre vistes sense recàrrega de pàgina.

**RouterLinkActive**: afegit als enllaços de navegació per destacar la ruta activa.
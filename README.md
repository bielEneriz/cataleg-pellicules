# Catàleg de Pel·lícules

## Descripció del projecte
Aplicació Angular per gestionar un catàleg de pel·lícules. Permet veure el catàleg, cercar pel·lícules, veure detalls i guardar preferits.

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

## Instruccions d'execució en local

```bash
git clone https://github.com/bielEneriz/cataleg-pellicules
cd cataleg-pellicules
npm install
ng serve
```
Obrir http://localhost:4200

## Build de producció

```bash
ng build --configuration production
```
Mida aproximada del bundle: 354 kB (93 kB transferits)

## Credencials de prova

- **Email**: admin@test.com
- **Contrasenya**: 1234
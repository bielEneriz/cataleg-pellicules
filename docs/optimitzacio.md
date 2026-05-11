# Documentació d'Optimització

## Components amb OnPush

- **ElementCardComponent**: component presentacional que rep dades via @Input(). S'ha triat perquè només necessita actualitzar-se quan canvia la referència de l'element.
- **PreferitsPanelComponent**: component presentacional que mostra la llista de preferits. S'ha triat perquè les seves dades provenen de signals externs.
- **CatalegPageComponent**: component principal del catàleg. S'ha triat per optimitzar la detecció de canvis en la llista d'elements.

## Virtualització

- **itemSize**: 80px per element
- **Nombre d'elements**: 50
- El component `CdkVirtualScrollViewport` renderitza només els elements visibles, reduint el temps de renderització.
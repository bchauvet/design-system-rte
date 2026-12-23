- La navigation repliée n'affiche que les éléments du premier niveau : ses sous-menus ne sont pas accessibles.
- L'ouverture des sous-menus est oubliée lorsque `items` est remplacé par un autre tableau.
- Un libellé ou un titre trop long est tronqué.

## Différences avec React

- `header` et `footer` sont des slots.
- `activeItem` s'applique aussi aux éléments des sous-menus.
- `onClick` est appelé pour les éléments avec ou sans `href`.
- Le lien actif est annoncé (`aria-current`), et le badge fait partie du nom de l'élément.
- Les éléments d'un sous-menu fermé ne peuvent pas recevoir le focus, liens compris.

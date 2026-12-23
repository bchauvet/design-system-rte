- Le menu ne s'ouvre pas de lui-même : le déclencheur doit modifier `isOpen`.
- Un seul sous-menu est ouvert à la fois par niveau. Dans un même menu, les éléments qui ont un sous-menu doivent avoir des libellés différents.
- `isSelected` et `isIndeterminate` sont gérés par le parent.

## Différences avec React

- Un élément avec `hasCheckbox` est annoncé comme une case à cocher (`menuitemcheckbox`), et un clic sur la case n'émet `click` qu'une fois.
- Entrée et Espace ferment aussi le menu lorsque `click` n'est pas écouté.
- Un élément désactivé est annoncé comme tel et n'ouvre pas son sous-menu.
- Le focus revient au bouton déclencheur lorsqu'un élément est activé.
- Le menu se replace lorsque sa taille change, et un sous-menu ouvert depuis une modale s'affiche au-dessus d'elle.
- `close` n'est pas émis lorsque le menu est déjà fermé.

## Props

| Nom             | Type                                        | Valeur par défaut | Description                                     |
| --------------- | ------------------------------------------- | ----------------- | ----------------------------------------------- |
| name            | string                                      | -                 | Nom d'une icône togglable.                      |
| selected        | boolean                                     | -                 | État du bouton, à lier avec `v-model:selected`. |
| defaultSelected | boolean                                     | false             | État initial, sans `v-model:selected`.          |
| size            | s \| m \| l                                 | "m"               | Taille du bouton.                               |
| appearance      | brand \| neutral                            | "brand"           | Apparence visuelle.                             |
| hierarchy       | primary \| secondary \| text \| transparent | "primary"         | Hiérarchie visuelle.                            |
| isCritical      | boolean                                     | false             | Active le style critique.                       |
| isReversed      | boolean                                     | false             | Bouton sur fond sombre.                         |
| compactSpacing  | boolean                                     | false             | Réduit l'espacement interne.                    |
| disabled        | boolean                                     | false             | Désactive le bouton.                            |
| type            | button \| submit \| reset                   | "button"          | Type natif du bouton.                           |
| badgeContent    | number \| icon \| empty                     | -                 | Type de contenu du badge.                       |
| badgeCount      | number                                      | -                 | Nombre affiché dans le badge.                   |
| badgeIcon       | string                                      | -                 | Icône du badge.                                 |
| badgeType       | brand \| neutral \| indicator               | -                 | Type visuel du badge.                           |

## Évènements

| Nom             | Type                        | Description                 |
| --------------- | --------------------------- | --------------------------- |
| update:selected | (selected: boolean) => void | Émis lorsque l'état change. |
| click           | (event: MouseEvent) => void | Émis au clic du bouton.     |

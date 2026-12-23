## Props

| Nom            | Type                                        | Valeur par défaut | Description                                                    |
| -------------- | ------------------------------------------- | ----------------- | -------------------------------------------------------------- |
| name           | string                                      | -                 | Nom de l'icône. Un nom invalide empêche l'affichage du bouton. |
| size           | s \| m \| l                                 | "m"               | Taille du bouton.                                              |
| appearance     | brand \| neutral                            | "brand"           | Apparence visuelle.                                            |
| hierarchy      | primary \| secondary \| text \| transparent | "primary"         | Hiérarchie visuelle.                                           |
| isCritical     | boolean                                     | false             | Active le style critique.                                      |
| isReversed     | boolean                                     | false             | Bouton sur fond sombre.                                        |
| iconAppearance | outlined \| filled                          | "outlined"        | Apparence de l'icône, pour les icônes togglables.              |
| compactSpacing | boolean                                     | false             | Réduit l'espacement interne.                                   |
| disabled       | boolean                                     | false             | Désactive le bouton.                                           |
| type           | button \| submit \| reset                   | "button"          | Type natif du bouton.                                          |
| badgeContent   | number \| icon \| empty                     | -                 | Type de contenu du badge.                                      |
| badgeCount     | number                                      | -                 | Nombre affiché dans le badge.                                  |
| badgeIcon      | string                                      | -                 | Icône du badge.                                                |
| badgeType      | brand \| neutral \| indicator               | -                 | Type visuel du badge.                                          |

Les autres attributs sont transmis à l'élément `<button>`.

## Évènements

| Nom   | Type                        | Description             |
| ----- | --------------------------- | ----------------------- |
| click | (event: MouseEvent) => void | Émis au clic du bouton. |

## Éléments exposés

| Nom     | Type                      | Description                                        |
| ------- | ------------------------- | -------------------------------------------------- |
| element | HTMLButtonElement \| null | Élément natif, accessible par une ref de template. |

## Props

| Nom            | Type                                               | Valeur par défaut | Description                                 |
| -------------- | -------------------------------------------------- | ----------------- | ------------------------------------------- |
| label          | string                                             | -                 | Texte du bouton principal.                  |
| options        | SplitButtonOption[]                                | -                 | Éléments du menu.                           |
| ariaLabelRight | string                                             | -                 | Nom accessible du bouton qui ouvre le menu. |
| appearance     | primary \| secondary                               | "primary"         | Apparence visuelle.                         |
| size           | s \| m \| l                                        | "m"               | Taille du bouton.                           |
| position       | bottom-start \| bottom-end \| top-start \| top-end | "bottom-start"    | Position du menu.                           |
| icon           | string                                             | -                 | Icône du bouton principal.                  |
| compactSpacing | boolean                                            | false             | Réduit l'espacement interne.                |
| disabled       | boolean                                            | false             | Désactive les deux boutons.                 |
| showBadge      | boolean                                            | false             | Affiche un badge.                           |
| badgeContent   | number \| icon \| empty                            | -                 | Type de contenu du badge.                   |
| badgeCount     | number                                             | -                 | Nombre affiché dans le badge.               |
| badgeIcon      | string                                             | -                 | Icône du badge.                             |
| badgeType      | brand \| neutral \| indicator                      | -                 | Type visuel du badge.                       |
| badgeSize      | xs \| s \| m \| l                                  | -                 | Taille du badge.                            |

`class`, `style` et `title` s'appliquent au conteneur. Les autres attributs sont transmis au bouton principal.

### SplitButtonOption

| Nom          | Type                                         | Valeur par défaut | Description                          |
| ------------ | -------------------------------------------- | ----------------- | ------------------------------------ |
| id           | string                                       | -                 | Identifiant de l'élément.            |
| label        | string                                       | -                 | Texte de l'élément.                  |
| onClick      | (event: MouseEvent \| KeyboardEvent) => void | -                 | Appelé lorsque l'élément est activé. |
| icon         | string                                       | -                 | Icône affichée avant le texte.       |
| disabled     | boolean                                      | false             | Désactive l'élément.                 |
| showBadge    | boolean                                      | false             | Affiche un badge.                    |
| badgeContent | number \| icon \| empty                      | -                 | Type de contenu du badge.            |
| badgeCount   | number                                       | -                 | Nombre affiché dans le badge.        |
| badgeIcon    | string                                       | -                 | Icône du badge.                      |
| badgeType    | brand \| neutral \| indicator                | -                 | Type visuel du badge.                |

## Évènements

| Nom   | Type                        | Description                       |
| ----- | --------------------------- | --------------------------------- |
| click | (event: MouseEvent) => void | Émis au clic du bouton principal. |

## Éléments exposés

| Nom     | Type                      | Description                                           |
| ------- | ------------------------- | ----------------------------------------------------- |
| element | HTMLButtonElement \| null | Bouton principal, accessible par une ref de template. |

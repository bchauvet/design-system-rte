## Props

| Nom        | Type             | Valeur par défaut | Description                                                                                           |
| ---------- | ---------------- | ----------------- | ----------------------------------------------------------------------------------------------------- |
| title      | string           | -                 | Titre de l'accordion.                                                                                 |
| isOpen     | boolean          | false             | État de l'accordion, à lier avec `v-model:is-open`. Sans liaison, l'accordion gère lui-même son état. |
| icon       | string           | -                 | Icône affichée avant le titre.                                                                        |
| alignment  | left \| right    | "right"           | Côté du chevron.                                                                                      |
| appearance | brand \| neutral | "brand"           | Apparence visuelle.                                                                                   |
| size       | s \| l           | "s"               | Taille de l'en-tête.                                                                                  |
| isCompact  | boolean          | false             | Réduit la hauteur et les espacements.                                                                 |
| disabled   | boolean          | false             | Désactive l'accordion.                                                                                |
| id         | string           | généré            | Base des identifiants de l'en-tête et du contenu.                                                     |

Les autres attributs sont transmis au bouton de l'en-tête.

## Évènements

| Nom           | Type                      | Description                                   |
| ------------- | ------------------------- | --------------------------------------------- |
| update:isOpen | (isOpen: boolean) => void | Émis lorsque l'accordion s'ouvre ou se ferme. |

## Slots

| Nom     | Description             |
| ------- | ----------------------- |
| default | Contenu de l'accordion. |

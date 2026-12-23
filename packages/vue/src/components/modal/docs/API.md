## Props

| Nom                 | Type                    | Valeur par défaut | Description                                            |
| ------------------- | ----------------------- | ----------------- | ------------------------------------------------------ |
| isOpen              | boolean                 | -                 | Affichage de la modale, à lier avec `v-model:is-open`. |
| title               | string                  | -                 | Titre de la modale.                                    |
| description         | string                  | -                 | Texte affiché avant le contenu.                        |
| icon                | string                  | -                 | Icône affichée avant le titre.                         |
| iconAppearance      | outlined \| filled      | "outlined"        | Apparence de l'icône, pour les icônes togglables.      |
| size                | xs \| s \| m \| l \| xl | "m"               | Largeur de la modale : 496, 656, 936, 1168 ou 1328 px. |
| closeOnOverlayClick | boolean                 | true              | Ferme la modale au clic sur le fond.                   |
| id                  | string                  | généré            | Base des identifiants du titre et de la description.   |

Les autres attributs sont transmis à l'élément `<dialog>`.

## Évènements

| Nom           | Type                      | Description                                 |
| ------------- | ------------------------- | ------------------------------------------- |
| update:isOpen | (isOpen: boolean) => void | Émis lorsque l'utilisateur ferme la modale. |
| close         | () => void                | Émis lorsque l'utilisateur ferme la modale. |

## Slots

| Nom             | Description                                |
| --------------- | ------------------------------------------ |
| default         | Contenu affiché après la description.      |
| primaryButton   | Action principale, en général un `Button`. |
| secondaryButton | Action secondaire, en général un `Button`. |

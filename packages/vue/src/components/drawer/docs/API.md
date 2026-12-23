## Props

| Nom                  | Type                | Valeur par défaut | Description                                                                     |
| -------------------- | ------------------- | ----------------- | ------------------------------------------------------------------------------- |
| id                   | string              | -                 | Identifiant du drawer, repris dans le nom accessible des boutons d'ouverture.   |
| isOpen               | boolean             | -                 | Affichage du drawer, à lier avec `v-model:is-open`.                             |
| position             | modal \| responsive | "modal"           | `modal` affiche le drawer au-dessus de la page, `responsive` à côté du contenu. |
| title                | string              | -                 | Titre de l'en-tête par défaut.                                                  |
| icon                 | string              | -                 | Icône affichée avant le titre.                                                  |
| iconAppearance       | outlined \| filled  | "outlined"        | Apparence de l'icône, pour les icônes togglables.                               |
| ariaLabel            | string              | -                 | Nom accessible, obligatoire sans l'en-tête par défaut.                          |
| width                | string              | -                 | Largeur CSS du drawer.                                                          |
| primaryButtonLabel   | string              | -                 | Libellé du bouton principal du pied par défaut.                                 |
| secondaryButtonLabel | string              | -                 | Libellé du bouton secondaire du pied par défaut.                                |
| fixedHeader          | boolean             | -                 | Fixe l'en-tête : seul le contenu défile.                                        |
| showHeader           | boolean             | true              | Affiche l'en-tête.                                                              |
| showFooter           | boolean             | true              | Affiche le pied.                                                                |
| isClosable           | boolean             | true              | Affiche le bouton de fermeture de l'en-tête par défaut.                         |
| isCollapsible        | boolean             | false             | Affiche un bouton qui ouvre et ferme le drawer.                                 |
| closeOnEscape        | boolean             | false             | Ferme le drawer avec Échap.                                                     |
| closeOnOverlayClick  | boolean             | false             | Ferme le drawer au clic sur le fond, en position `modal`.                       |

Les autres attributs sont transmis au panneau.

## Évènements

| Nom                  | Type                      | Description                                          |
| -------------------- | ------------------------- | ---------------------------------------------------- |
| update:isOpen        | (isOpen: boolean) => void | Émis lorsque l'utilisateur ouvre ou ferme le drawer. |
| close                | () => void                | Émis à la fermeture par la croix, Échap ou le fond.  |
| clickToggle          | () => void                | Émis au clic du bouton affiché par `isCollapsible`.  |
| clickPrimaryButton   | () => void                | Émis au clic du bouton principal.                    |
| clickSecondaryButton | () => void                | Émis au clic du bouton secondaire.                   |

## Slots

| Nom     | Description                                                              |
| ------- | ------------------------------------------------------------------------ |
| content | Contenu du drawer. Obligatoire.                                          |
| header  | Remplace l'en-tête par défaut.                                           |
| footer  | Remplace le pied par défaut.                                             |
| default | Contenu de la page à côté du drawer, en position `responsive` seulement. |

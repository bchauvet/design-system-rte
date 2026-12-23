## Dropdown

### Props

| Nom          | Type                                   | Valeur par défaut | Description                                                                                   |
| ------------ | -------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------- |
| isOpen       | boolean                                | false             | Affichage du menu, à lier avec `v-model:is-open`.                                             |
| position     | auto \| top \| bottom \| left \| right | "bottom"          | Position du menu.                                                                             |
| alignment    | start \| center \| end                 | "start"           | Alignement par rapport au déclencheur.                                                        |
| offset       | number                                 | 0                 | Espace en pixels entre le déclencheur et le menu.                                             |
| autoClose    | boolean                                | true              | Ferme le menu lorsqu'un élément est activé.                                                   |
| autofocus    | boolean                                | true              | Place le focus sur le premier élément à l'ouverture.                                          |
| isList       | boolean                                | true              | Présente le contenu comme un menu. À désactiver pour un contenu autre que des `DropdownItem`. |
| hasMaxWidth  | boolean                                | true              | Limite la largeur du menu à 300 px.                                                           |
| maxHeight    | number \| string                       | -                 | Hauteur maximale. Au-delà, le contenu défile.                                                 |
| overlayLevel | low \| high                            | automatique       | Niveau d'affichage. `high` place le menu au-dessus d'une modale.                              |
| dropdownId   | string                                 | généré            | Identifiant du menu.                                                                          |
| hasParent    | boolean                                | false             | Réservé aux sous-menus de `DropdownItem`.                                                     |

Les autres attributs, comme `class` et `style`, sont transmis au menu.

### Évènements

| Nom           | Type                      | Description                               |
| ------------- | ------------------------- | ----------------------------------------- |
| update:isOpen | (isOpen: boolean) => void | Émis lorsque le menu demande à se fermer. |
| close         | () => void                | Émis lorsque le menu demande à se fermer. |

### Slots

| Nom     | Description                        |
| ------- | ---------------------------------- |
| trigger | Élément qui ouvre le menu.         |
| default | Contenu du menu.                   |
| header  | Contenu affiché au-dessus du menu. |
| footer  | Contenu affiché sous le menu.      |

## DropdownItem

### Props

| Nom             | Type                          | Valeur par défaut | Description                                                 |
| --------------- | ----------------------------- | ----------------- | ----------------------------------------------------------- |
| label           | string                        | -                 | Texte de l'élément.                                         |
| leftIcon        | string                        | -                 | Icône affichée avant le texte.                              |
| trailingText    | string                        | -                 | Texte affiché à droite, comme un raccourci clavier.         |
| href            | string                        | -                 | Affiche un lien, avec le composant du `NavigationProvider`. |
| externalLink    | boolean                       | false             | Ouvre le lien dans un nouvel onglet.                        |
| disabled        | boolean                       | false             | Désactive l'élément.                                        |
| hasSeparator    | boolean                       | false             | Affiche un séparateur sous l'élément.                       |
| hasIndent       | boolean                       | false             | Décale le texte. Sans effet avec `leftIcon`.                |
| hasCheckbox     | boolean                       | false             | Affiche une case à cocher.                                  |
| isSelected      | boolean                       | false             | État sélectionné.                                           |
| isIndeterminate | boolean                       | false             | État indéterminé de la case à cocher.                       |
| isCritical      | boolean                       | false             | Applique le style critique.                                 |
| showBadge       | boolean                       | false             | Affiche un badge.                                           |
| badgeContent    | number \| icon \| empty       | -                 | Type de contenu du badge.                                   |
| badgeCount      | number                        | -                 | Nombre affiché dans le badge.                               |
| badgeIcon       | string                        | -                 | Icône du badge.                                             |
| badgeType       | brand \| neutral \| indicator | -                 | Type visuel du badge.                                       |
| badgeSize       | xs \| s \| m \| l             | -                 | Taille du badge.                                            |

### Évènements

| Nom   | Type                                         | Description                             |
| ----- | -------------------------------------------- | --------------------------------------- |
| click | (event: MouseEvent \| KeyboardEvent) => void | Émis au clic, ou avec Entrée ou Espace. |

### Slots

| Nom     | Description                    |
| ------- | ------------------------------ |
| default | `DropdownItem` d'un sous-menu. |

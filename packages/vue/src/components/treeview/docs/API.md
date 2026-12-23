## Props

| Nom          | Type                | Valeur par défaut | Description                                                                               |
| ------------ | ------------------- | ----------------- | ----------------------------------------------------------------------------------------- |
| items        | TreeviewItemProps[] | -                 | Éléments de l'arborescence.                                                               |
| selectedId   | string              | -                 | Élément sélectionné, à lier avec `v-model:selected-id`.                                   |
| selectedPath | string              | -                 | Position de l'élément sélectionné au départ, comme "0-1-0". Sans effet avec `selectedId`. |
| checkedIds   | string[]            | []                | Éléments cochés, à lier avec `v-model:checked-ids`.                                       |
| hasCheckbox  | boolean             | false             | Affiche une case à cocher sur chaque élément.                                             |
| isCompact    | boolean             | false             | Réduit la hauteur des lignes et masque les icônes.                                        |
| id           | string              | -                 | Identifiant de l'arborescence.                                                            |

Les autres attributs, comme `aria-label`, sont transmis à l'arborescence.

### TreeviewItemProps

| Nom               | Type                     | Valeur par défaut        | Description                                                                                      |
| ----------------- | ------------------------ | ------------------------ | ------------------------------------------------------------------------------------------------ |
| labelText         | string                   | -                        | Libellé.                                                                                         |
| id                | string                   | valeur de `labelText`    | Identifiant de l'élément.                                                                        |
| items             | TreeviewItemProps[]      | -                        | Enfants.                                                                                         |
| isOpen            | boolean                  | false                    | Affiche les enfants.                                                                             |
| icon              | string                   | -                        | Icône affichée avant le libellé.                                                                 |
| disabled          | boolean                  | false                    | Désactive l'élément.                                                                             |
| hasCheckbox       | boolean                  | valeur de l'arborescence | Affiche une case à cocher, pour l'élément et ses enfants.                                        |
| hasBadge          | boolean                  | false                    | Affiche un indicateur.                                                                           |
| actionIcon        | string                   | -                        | Icône du bouton d'action.                                                                        |
| actionMenuItems   | TreeviewActionMenuItem[] | -                        | Menu ouvert par le bouton d'action : `label`, `leftIcon`, `disabled`, `hasSeparator`, `onClick`. |
| onActionIconClick | (id: string) => void     | -                        | Appelé au clic du bouton d'action, sans `actionMenuItems`.                                       |

## Évènements

| Nom               | Type                    | Description                                 |
| ----------------- | ----------------------- | ------------------------------------------- |
| update:selectedId | (id: string) => void    | Émis lorsque la sélection change.           |
| update:checkedIds | (ids: string[]) => void | Émis lorsque les éléments cochés changent.  |
| openChange        | ({ id, open }) => void  | Émis lorsqu'un élément est ouvert ou fermé. |

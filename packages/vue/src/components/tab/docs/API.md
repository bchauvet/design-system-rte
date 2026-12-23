## Props

| Nom            | Type                   | Valeur par défaut | Description                                                                        |
| -------------- | ---------------------- | ----------------- | ---------------------------------------------------------------------------------- |
| options        | TabItemProps[]         | -                 | Onglets à afficher.                                                                |
| selectedTabId  | string                 | -                 | Onglet sélectionné, à lier avec `v-model:selected-tab-id`.                         |
| direction      | horizontal \| vertical | "horizontal"      | Disposition des onglets.                                                           |
| alignment      | start \| center        | "start"           | Alignement des onglets.                                                            |
| overflowType   | scrollable \| dropdown | "scrollable"      | Comportement lorsque les onglets dépassent : des flèches de défilement ou un menu. |
| compactSpacing | boolean                | false             | Réduit la hauteur des onglets.                                                     |
| inverted       | boolean                | false             | Onglets sur fond sombre.                                                           |
| ariaLabel      | string                 | -                 | Nom accessible de la liste.                                                        |
| ariaLabelledby | string                 | -                 | Identifiant de l'élément qui nomme la liste.                                       |

### TabItemProps

| Nom          | Type                          | Valeur par défaut | Description                               |
| ------------ | ----------------------------- | ----------------- | ----------------------------------------- |
| id           | string                        | -                 | Identifiant de l'onglet.                  |
| panelId      | string                        | -                 | Identifiant du panneau associé.           |
| label        | string                        | -                 | Libellé.                                  |
| ariaLabel    | string                        | -                 | Nom accessible, obligatoire sans `label`. |
| icon         | string                        | -                 | Icône affichée avant le libellé.          |
| disabled     | boolean                       | false             | Désactive l'onglet.                       |
| showBadge    | boolean                       | false             | Affiche un badge.                         |
| badgeContent | number \| icon \| empty       | -                 | Type de contenu du badge.                 |
| badgeCount   | number                        | -                 | Nombre affiché dans le badge.             |
| badgeIcon    | string                        | -                 | Icône du badge.                           |
| badgeType    | brand \| neutral \| indicator | -                 | Type visuel du badge.                     |

## Évènements

| Nom                  | Type                 | Description                       |
| -------------------- | -------------------- | --------------------------------- |
| update:selectedTabId | (id: string) => void | Émis lorsque la sélection change. |

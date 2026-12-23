## Props

| Nom             | Type             | Valeur par défaut | Description                                                  |
| --------------- | ---------------- | ----------------- | ------------------------------------------------------------ |
| options         | SegmentOptions[] | -                 | Deux ou trois segments.                                      |
| selectedSegment | string           | -                 | Segment sélectionné, à lier avec `v-model:selected-segment`. |
| appearance      | brand \| neutral | "brand"           | Apparence visuelle.                                          |
| isCompact       | boolean          | false             | Réduit la hauteur.                                           |

Les autres attributs, comme `aria-label`, sont transmis au groupe.

### SegmentOptions

| Nom          | Type                          | Valeur par défaut | Description                           |
| ------------ | ----------------------------- | ----------------- | ------------------------------------- |
| id           | string                        | -                 | Identifiant du segment.               |
| labelText    | string                        | -                 | Libellé.                              |
| icon         | string                        | -                 | Icône affichée à la place du libellé. |
| ariaLabel    | string                        | -                 | Nom accessible, sans `labelText`.     |
| showBadge    | boolean                       | false             | Affiche un badge.                     |
| badgeContent | number \| icon \| empty       | -                 | Type de contenu du badge.             |
| badgeCount   | number                        | -                 | Nombre affiché dans le badge.         |
| badgeIcon    | string                        | -                 | Icône du badge.                       |
| badgeType    | brand \| neutral \| indicator | -                 | Type visuel du badge.                 |
| badgeSize    | xs \| s \| m \| l             | -                 | Taille du badge.                      |

## Évènements

| Nom                    | Type                 | Description                       |
| ---------------------- | -------------------- | --------------------------------- |
| update:selectedSegment | (id: string) => void | Émis lorsque la sélection change. |

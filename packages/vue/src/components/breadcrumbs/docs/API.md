## Props

| Nom                    | Type                          | Valeur par défaut | Description                                                                                          |
| ---------------------- | ----------------------------- | ----------------- | ---------------------------------------------------------------------------------------------------- |
| items                  | BreadcrumbItemProps[]         | -                 | Pages du fil, de la racine à la page courante.                                                       |
| ariaLabel              | string                        | "Fil d'Ariane"    | Nom accessible de la navigation.                                                                     |
| breadcrumbItemMaxWidth | number                        | -                 | Largeur maximale d'un élément, en pixels. Un libellé tronqué s'affiche en entier dans une infobulle. |
| showBadge              | boolean                       | false             | Affiche un badge. Placé sur le bouton des pages masquées.                                            |
| badgeContent           | number \| icon \| empty       | -                 | Type de contenu du badge.                                                                            |
| badgeCount             | number                        | -                 | Nombre affiché dans le badge.                                                                        |
| badgeIcon              | string                        | -                 | Icône du badge.                                                                                      |
| badgeType              | brand \| neutral \| indicator | -                 | Type visuel du badge.                                                                                |
| badgeSize              | xs \| s \| m \| l             | -                 | Taille du badge.                                                                                     |

### BreadcrumbItemProps

| Nom          | Type                          | Valeur par défaut | Description                   |
| ------------ | ----------------------------- | ----------------- | ----------------------------- |
| label        | string                        | -                 | Libellé de la page.           |
| link         | string                        | -                 | Adresse de la page.           |
| showBadge    | boolean                       | false             | Affiche un badge.             |
| badgeContent | number \| icon \| empty       | -                 | Type de contenu du badge.     |
| badgeCount   | number                        | -                 | Nombre affiché dans le badge. |
| badgeIcon    | string                        | -                 | Icône du badge.               |
| badgeType    | brand \| neutral \| indicator | -                 | Type visuel du badge.         |
| badgeSize    | xs \| s \| m \| l             | -                 | Taille du badge.              |

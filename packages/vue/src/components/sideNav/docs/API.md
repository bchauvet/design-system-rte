## Props

| Nom               | Type                | Valeur par défaut     | Description                                                                                           |
| ----------------- | ------------------- | --------------------- | ----------------------------------------------------------------------------------------------------- |
| items             | NavItemProps[]      | -                     | Éléments de la navigation.                                                                            |
| activeItem        | string              | -                     | Identifiant de l'élément actif, à lier avec `v-model:active-item`.                                    |
| headerConfig      | SideNavHeaderConfig | -                     | En-tête : `identifier`, `title`, `version`, `link`, `onClick`, `ariaLabel`, `isCompact` et `tooltip`. |
| footerItems       | NavItemProps[]      | -                     | Éléments du pied.                                                                                     |
| collapsible       | boolean             | false                 | Affiche un bouton qui replie la navigation.                                                           |
| isCollapsed       | boolean             | -                     | Navigation repliée, à lier avec `v-model:is-collapsed`.                                               |
| defaultCollapsed  | boolean             | false                 | État initial, sans `v-model:is-collapsed`.                                                            |
| openCollapseText  | string              | "Ouvrir le menu"      | Libellé du bouton lorsque la navigation est repliée.                                                  |
| closeCollapseText | string              | "Réduire le menu"     | Libellé du bouton lorsque la navigation est dépliée.                                                  |
| size              | s \| m \| l         | "m"                   | Largeur : 224, 320 ou 504 px.                                                                         |
| appearance        | brand \| neutral    | "brand"               | Apparence visuelle.                                                                                   |
| contrast          | low \| high         | "high"                | Contraste du fond.                                                                                    |
| ariaLabel         | string              | "Navigation latérale" | Nom accessible de la navigation.                                                                      |

### NavItemProps

| Nom            | Type           | Valeur par défaut | Description                                                                        |
| -------------- | -------------- | ----------------- | ---------------------------------------------------------------------------------- |
| label          | string         | -                 | Libellé.                                                                           |
| id             | string         | -                 | Identifiant, nécessaire pour `activeItem`.                                         |
| icon           | string         | -                 | Icône affichée avant le libellé.                                                   |
| hasLeadingIcon | boolean        | true              | Affiche l'icône.                                                                   |
| href           | string         | -                 | Adresse. Le lien utilise le composant du `NavigationProvider`.                     |
| externalLink   | boolean        | false             | Ouvre le lien dans un nouvel onglet.                                               |
| onClick        | () => void     | -                 | Appelé lorsque l'élément est activé.                                               |
| active         | boolean        | -                 | Marque l'élément comme actif. Prioritaire sur `activeItem`.                        |
| badge          | BadgeProps     | -                 | Badge affiché à droite, ou en point sur l'icône lorsque la navigation est repliée. |
| hasDivider     | boolean        | false             | Affiche un séparateur sous l'élément.                                              |
| items          | NavItemProps[] | -                 | Éléments d'un sous-menu.                                                           |
| open           | boolean        | false             | Ouvre le sous-menu au départ.                                                      |

## Évènements

| Nom                | Type                           | Description                                        |
| ------------------ | ------------------------------ | -------------------------------------------------- |
| update:isCollapsed | (isCollapsed: boolean) => void | Émis lorsque la navigation est repliée ou dépliée. |
| update:activeItem  | (id: string) => void           | Émis au clic d'un lien.                            |

## Slots

| Nom     | Description                                   |
| ------- | --------------------------------------------- |
| default | Contenu de la page, à côté de la navigation.  |
| header  | Remplace `headerConfig`.                      |
| footer  | Remplace `footerItems` et le bouton de repli. |

`BaseSideNav` fournit le panneau seul, avec les slots `header`, `body`, `footer` et `default`.

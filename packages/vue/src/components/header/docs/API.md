## Props

| Nom                         | Type                          | Valeur par défaut       | Description                                                                                                          |
| --------------------------- | ----------------------------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------- |
| applicationName             | string                        | -                       | Nom de l'application.                                                                                                |
| logoSrc                     | string                        | -                       | Adresse du logo.                                                                                                     |
| homeLink                    | string                        | "/"                     | Adresse du logo et du nom.                                                                                           |
| versionNumber               | string                        | -                       | Version affichée sous le nom, sauf en mode compact.                                                                  |
| appearance                  | brand \| neutral              | "brand"                 | Apparence visuelle.                                                                                                  |
| compactSpacing              | boolean                       | false                   | Réduit la hauteur.                                                                                                   |
| navigationItems             | HeaderNavigationItem[]        | []                      | Liens : `label`, `href`, `active`, `disabled`, `externalLink`, `ariaLabel`.                                          |
| navigationAriaLabel         | string                        | "Navigation principale" | Nom accessible de la navigation.                                                                                     |
| hasSearchbar                | boolean                       | true                    | Affiche la recherche.                                                                                                |
| searchValue                 | string                        | -                       | Texte recherché, à lier avec `v-model:search-value`.                                                                 |
| searchbarProps              | SearchBarProps                | -                       | Autres props de la `Searchbar`.                                                                                      |
| actionButton                | { label, iconName, disabled } | -                       | Bouton d'action.                                                                                                     |
| iconButtons                 | HeaderIconButtonConfig[]      | -                       | Boutons : `iconName`, `ariaLabel`, `disabled`, `badge`.                                                              |
| hasAvatar                   | boolean                       | true                    | Affiche l'avatar si `avatarProps` est renseigné.                                                                     |
| avatarProps                 | AvatarProps                   | -                       | Props de l'`Avatar`, sauf `size`. `onClick` le rend cliquable.                                                       |
| hasLeftSection              | boolean                       | true                    | Affiche la partie gauche.                                                                                            |
| hasRightSection             | boolean                       | true                    | Affiche la partie droite.                                                                                            |
| hasDivider                  | boolean                       | false                   | Affiche un séparateur sous l'en-tête.                                                                                |
| subHeaderConfig             | { items, ariaLabel }          | -                       | Fil d'Ariane affiché sous l'en-tête.                                                                                 |
| isSticky                    | boolean                       | false                   | Garde l'en-tête en haut de la page.                                                                                  |
| showAtScrollUp              | boolean                       | false                   | Avec `isSticky`, masque l'en-tête vers le bas et l'affiche vers le haut.                                             |
| mobileMenuItems             | DropdownItemProps[]           | -                       | Éléments du menu mobile.                                                                                             |
| isMobileMenuOpen            | boolean                       | false                   | Ouverture du menu mobile, à lier avec `v-model:is-mobile-menu-open`. Sans liaison, l'en-tête gère lui-même cet état. |
| mobileMenuIconProps         | HeaderIconButtonConfig        | -                       | Icône et nom accessible du bouton du menu mobile.                                                                    |
| mobileSearchButtonAriaLabel | string                        | "Rechercher"            | Nom accessible du bouton de recherche mobile.                                                                        |

## Évènements

| Nom                     | Type                        | Description                                           |
| ----------------------- | --------------------------- | ----------------------------------------------------- |
| update:searchValue      | (value: string) => void     | Émis à chaque modification de la recherche.           |
| search                  | (value: string) => void     | Émis lorsque la recherche est lancée.                 |
| searchClear             | () => void                  | Émis lorsque la recherche est effacée.                |
| searchActiveChange      | (isActive: boolean) => void | Émis lorsque la recherche mobile s'ouvre ou se ferme. |
| actionButtonClick       | () => void                  | Émis au clic du bouton d'action.                      |
| iconButtonClick         | (iconName: string) => void  | Émis au clic d'un bouton de `iconButtons`.            |
| update:isMobileMenuOpen | (isOpen: boolean) => void   | Émis lorsque le menu mobile s'ouvre ou se ferme.      |

## Slots

| Nom          | Description                                                |
| ------------ | ---------------------------------------------------------- |
| leftSection  | Remplace le logo, le nom et la version.                    |
| rightSection | Contenu affiché après l'avatar.                            |
| mobileMenu   | Contenu du menu mobile. Prioritaire sur `mobileMenuItems`. |

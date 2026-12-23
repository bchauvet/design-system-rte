## Props

| Nom            | Type                   | Valeur par défaut | Description                                                                |
| -------------- | ---------------------- | ----------------- | -------------------------------------------------------------------------- |
| options        | DynamicTabItemOption[] | -                 | Onglets, à lier avec `v-model:options`.                                    |
| selectedTabId  | string                 | -                 | Onglet sélectionné, à lier avec `v-model:selected-tab-id`.                 |
| newTabConfig   | DynamicTabItemOption   | -                 | Onglet ajouté par le bouton « + ». Son `id` est complété s'il existe déjà. |
| isClosable     | boolean                | true              | Permet de fermer les onglets.                                              |
| isEditable     | boolean                | true              | Permet de renommer les onglets.                                            |
| appearance     | neutral \| brand       | "neutral"         | Apparence visuelle.                                                        |
| compactSpacing | boolean                | false             | Réduit la hauteur des onglets.                                             |
| iconName       | string                 | -                 | Icône affichée dans tous les onglets.                                      |
| id             | string                 | "dynamic-tab"     | Base de l'identifiant de la liste.                                         |

### DynamicTabItemOption

| Nom          | Type                          | Valeur par défaut | Description                   |
| ------------ | ----------------------------- | ----------------- | ----------------------------- |
| id           | string                        | -                 | Identifiant de l'onglet.      |
| title        | string                        | -                 | Titre de l'onglet.            |
| badgeContent | number \| icon \| empty       | -                 | Type de contenu du badge.     |
| badgeCount   | number                        | -                 | Nombre affiché dans le badge. |
| badgeIcon    | string                        | -                 | Icône du badge.               |
| badgeType    | brand \| neutral \| indicator | -                 | Type visuel du badge.         |

## Évènements

| Nom                  | Type                                      | Description                                                  |
| -------------------- | ----------------------------------------- | ------------------------------------------------------------ |
| update:options       | (options: DynamicTabItemOption[]) => void | Émis lorsqu'un onglet est ajouté, fermé, renommé ou déplacé. |
| update:selectedTabId | (id: string) => void                      | Émis lorsque la sélection change.                            |

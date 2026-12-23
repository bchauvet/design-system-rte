## Props

| Nom                  | Type                                              | Valeur par défaut | Description                                                          |
| -------------------- | ------------------------------------------------- | ----------------- | -------------------------------------------------------------------- |
| selectedValue        | string                                            | -                 | Valeur sélectionnée, à lier avec `v-model:selected-value`.           |
| groupName            | string                                            | -                 | Nom du groupe, unique dans la page.                                  |
| items                | { value, labelText, ariaLabel, ariaLabelledBy }[] | -                 | Boutons du groupe.                                                   |
| direction            | horizontal \| vertical                            | "horizontal"      | Disposition des boutons.                                             |
| showItemsLabel       | boolean                                           | true              | Affiche les libellés. Sinon, donnez un `ariaLabel` à chaque élément. |
| groupTitleText       | string                                            | -                 | Titre du groupe.                                                     |
| groupHelpText        | string                                            | -                 | Texte d'aide.                                                        |
| isError              | boolean                                           | false             | Met le groupe en erreur.                                             |
| errorText            | string                                            | -                 | Message affiché lorsque `isError` vaut `true`.                       |
| disabled             | boolean                                           | false             | Désactive tous les boutons.                                          |
| isReadOnly           | boolean                                           | false             | Empêche la modification du choix.                                    |
| required             | boolean                                           | false             | Indique un choix obligatoire.                                        |
| showLabelRequirement | boolean                                           | false             | Écrit « (obligatoire) » ou « (facultatif) » à côté du titre.         |

## Évènements

| Nom                  | Type                    | Description                                                           |
| -------------------- | ----------------------- | --------------------------------------------------------------------- |
| update:selectedValue | (value: string) => void | Émis lorsque le choix change. Équivalent de `onValueChange` en React. |

## Props

| Nom            | Type                   | Valeur par défaut | Description                                                                   |
| -------------- | ---------------------- | ----------------- | ----------------------------------------------------------------------------- |
| modelValue     | string[]               | []                | Libellés cochés, dans l'ordre de `items`, à lier avec `v-model`.              |
| items          | string[]               | -                 | Libellés des cases.                                                           |
| direction      | vertical \| horizontal | "vertical"        | Disposition des cases.                                                        |
| showItemsLabel | boolean                | true              | Affiche les libellés. Sinon, ils nomment les cases pour les lecteurs d'écran. |
| groupTitle     | string                 | -                 | Titre du groupe.                                                              |
| showGroupTitle | boolean                | false             | Affiche le titre. Sinon, il est réservé aux lecteurs d'écran.                 |
| groupHelpText  | string                 | -                 | Texte d'aide.                                                                 |
| showHelpText   | boolean                | false             | Affiche le texte d'aide.                                                      |
| error          | boolean                | false             | Met le groupe en erreur.                                                      |
| errorMessage   | string                 | -                 | Message affiché lorsque `error` vaut `true`.                                  |
| disabled       | boolean                | false             | Désactive toutes les cases.                                                   |
| readOnly       | boolean                | false             | Empêche la modification des cases.                                            |

## Évènements

| Nom               | Type                      | Description                       |
| ----------------- | ------------------------- | --------------------------------- |
| update:modelValue | (items: string[]) => void | Émis lorsque la sélection change. |

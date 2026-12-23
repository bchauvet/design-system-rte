## Props

| Nom         | Type                                | Valeur par défaut | Description                                                                   |
| ----------- | ----------------------------------- | ----------------- | ----------------------------------------------------------------------------- |
| message     | string                              | -                 | Message affiché.                                                              |
| title       | string                              | -                 | Titre affiché.                                                                |
| type        | info \| error \| success \| warning | "info"            | Type de la bannière. `error` utilise le rôle `alert`, les autres `status`.    |
| isOpen      | boolean                             | true              | Affichage de la bannière, à lier avec `v-model:is-open`.                      |
| position    | push \| overlay                     | "push"            | `push` laisse la bannière dans la page, `overlay` la fixe en haut de l'écran. |
| closable    | boolean                             | false             | Affiche le bouton de fermeture. Toujours affiché en position `overlay`.       |
| actionLabel | string                              | -                 | Libellé du bouton d'action.                                                   |
| isCompact   | boolean                             | false             | Réduit les espacements et le texte.                                           |

## Évènements

| Nom           | Type                      | Description                                   |
| ------------- | ------------------------- | --------------------------------------------- |
| update:isOpen | (isOpen: boolean) => void | Émis lorsque l'utilisateur ferme la bannière. |
| close         | () => void                | Émis lorsque l'utilisateur ferme la bannière. |
| action        | () => void                | Émis au clic du bouton d'action.              |

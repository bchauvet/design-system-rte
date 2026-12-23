## Props

| Nom               | Type                                                                                | Valeur par défaut | Description                                                          |
| ----------------- | ----------------------------------------------------------------------------------- | ----------------- | -------------------------------------------------------------------- |
| message           | string                                                                              | -                 | Texte du toast.                                                      |
| type              | info \| success \| warning \| error \| neutral                                      | "neutral"         | Type du toast. Détermine aussi sa priorité.                          |
| isOpen            | boolean                                                                             | true              | Affichage du toast, à lier avec `v-model:is-open`.                   |
| placement         | top-right \| top-left \| top-center \| bottom-right \| bottom-left \| bottom-center | "bottom-right"    | Position à l'écran.                                                  |
| closable          | boolean                                                                             | true              | Affiche le bouton de fermeture et permet de fermer avec Échap.       |
| autoDismiss       | boolean                                                                             | false             | Ferme le toast après `duration`. Sans effet avec un bouton d'action. |
| duration          | short \| medium \| long                                                             | "medium"          | Délai de fermeture : 3, 5 ou 8 secondes.                             |
| actionButtonLabel | string                                                                              | -                 | Libellé du bouton d'action.                                          |
| showActionButton  | boolean                                                                             | true              | Affiche le bouton d'action si `actionButtonLabel` est renseigné.     |
| showLeftIcon      | boolean                                                                             | true              | Affiche l'icône.                                                     |
| iconName          | string                                                                              | -                 | Icône du type `neutral`, qui n'en a pas par défaut.                  |

Les autres attributs sont transmis au toast.

## Évènements

| Nom               | Type                      | Description                                                             |
| ----------------- | ------------------------- | ----------------------------------------------------------------------- |
| update:isOpen     | (isOpen: boolean) => void | Émis lorsque le toast se ferme.                                         |
| close             | () => void                | Émis lorsque le toast est fermé par l'utilisateur ou à la fin du délai. |
| actionButtonClick | () => void                | Émis au clic du bouton d'action.                                        |

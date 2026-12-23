## Props

| Nom            | Type                     | Valeur par défaut | Description                                                                                        |
| -------------- | ------------------------ | ----------------- | -------------------------------------------------------------------------------------------------- |
| label          | string                   | -                 | Libellé affiché dans le Chip.                                                                      |
| type           | single \| multi \| input | "single"          | Comportement et rôle ARIA : `radio` pour `single`, `checkbox` pour `multi`, `option` pour `input`. |
| selected       | boolean                  | false             | Indique si le Chip est sélectionné, pour les types `single` et `multi`.                            |
| disabled       | boolean                  | false             | Désactive le Chip et son bouton de suppression.                                                    |
| appearance     | brand \| neutral         | "brand"           | Apparence visuelle du Chip.                                                                        |
| compactSpacing | boolean                  | false             | Réduit l'espacement interne du Chip.                                                               |
| id             | string                   | généré            | Identifiant du Chip.                                                                               |

## Évènements

| Nom   | Type                                         | Description                                                                           |
| ----- | -------------------------------------------- | ------------------------------------------------------------------------------------- |
| click | (event: MouseEvent \| KeyboardEvent) => void | Émis au clic, ou avec Entrée ou Espace.                                               |
| close | (event: MouseEvent) => void                  | Émis par le bouton de suppression d'un Chip `input`, ou avec Retour arrière ou Suppr. |

## Props

| Nom                | Type                                   | Valeur par défaut | Description                                                                                              |
| ------------------ | -------------------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------- |
| label              | string                                 | -                 | Texte de l'infobulle.                                                                                    |
| position           | auto \| top \| bottom \| left \| right | "top"             | Position de l'infobulle. `auto` choisit le côté selon la place disponible.                               |
| alignment          | start \| center \| end                 | "center"          | Position de la flèche.                                                                                   |
| arrow              | boolean                                | true              | Affiche la flèche.                                                                                       |
| gap                | number                                 | 4                 | Espace en pixels entre le déclencheur et l'infobulle.                                                    |
| shouldFocusTrigger | boolean                                | true              | Permet au déclencheur de recevoir le focus. À désactiver si le slot contient déjà un élément interactif. |
| showOnEllipsis     | boolean                                | false             | Affiche l'infobulle seulement si un texte du déclencheur est tronqué.                                    |
| preventOpening     | boolean                                | false             | Empêche l'affichage de l'infobulle.                                                                      |
| triggerStyles      | StyleValue                             | -                 | Styles du conteneur du déclencheur.                                                                      |

Les autres attributs sont transmis à l'infobulle.

## Slots

| Nom     | Description                 |
| ------- | --------------------------- |
| default | Déclencheur de l'infobulle. |

## Props

| Nom                  | Type                                    | Valeur par défaut | Description                                                     |
| -------------------- | --------------------------------------- | ----------------- | --------------------------------------------------------------- |
| label                | string                                  | -                 | Libellé du champ.                                               |
| value                | { hh: string; mm: string; ss: string }  | -                 | Heure choisie, à lier avec `v-model:value`.                     |
| defaultValue         | { hh: string; mm: string; ss: string }  | -                 | Heure initiale, sans `v-model:value`.                           |
| displaySeconds       | boolean                                 | true              | Affiche les secondes.                                           |
| hourIncrement        | number                                  | 1                 | Pas des heures, avec les flèches et les boutons.                |
| minuteIncrement      | number                                  | 1                 | Pas des minutes.                                                |
| secondIncrement      | number                                  | 1                 | Pas des secondes.                                               |
| isHourReadOnly       | boolean                                 | false             | Empêche la modification des heures.                             |
| isMinuteReadOnly     | boolean                                 | false             | Empêche la modification des minutes.                            |
| isSecondReadOnly     | boolean                                 | false             | Empêche la modification des secondes.                           |
| placeholder          | string                                  | -                 | Texte affiché dans le champ vide.                               |
| showLabel            | boolean                                 | true              | Affiche le libellé. Sinon, il est réservé aux lecteurs d'écran. |
| required             | boolean                                 | false             | Marque le champ comme obligatoire.                              |
| showLabelRequirement | boolean                                 | false             | Affiche l'indication « obligatoire » ou « optionnel ».          |
| assistiveTextLabel   | string                                  | -                 | Texte d'aide, masqué pendant l'ouverture du menu.               |
| assistiveAppearance  | description \| error \| success \| link | "description"     | Apparence du texte d'aide.                                      |
| showAssistiveIcon    | boolean                                 | false             | Affiche l'icône du texte d'aide.                                |
| assistiveTextLink    | string                                  | -                 | Adresse du texte d'aide, avec l'apparence `link`.               |
| isError              | boolean                                 | false             | Applique le style d'erreur.                                     |
| errorMessage         | string                                  | -                 | Remplace le texte d'aide en cas d'erreur.                       |
| disabled             | boolean                                 | false             | Désactive le champ, qui s'affiche vide.                         |
| readOnly             | boolean                                 | false             | Empêche la modification.                                        |
| isCompact            | boolean                                 | false             | Réduit la hauteur du champ.                                     |
| showResetIcon        | boolean                                 | false             | Affiche un bouton pour effacer la valeur.                       |
| id                   | string                                  | généré            | Identifiant du champ.                                           |

`class`, `style` et `title` s'appliquent au conteneur. Les autres attributs sont transmis au champ.

## Évènements

| Nom          | Type                                                    | Description                                                        |
| ------------ | ------------------------------------------------------- | ------------------------------------------------------------------ |
| update:value | (value: { hh: string; mm: string; ss: string }) => void | Émis lorsque l'heure change. Un nombre effacé est une chaîne vide. |

## Éléments exposés

| Nom     | Type                     | Description                                |
| ------- | ------------------------ | ------------------------------------------ |
| element | HTMLInputElement \| null | Champ, accessible par une ref de template. |

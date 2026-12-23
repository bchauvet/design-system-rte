## Props

| Nom                  | Type                                                | Valeur par défaut  | Description                                                              |
| -------------------- | --------------------------------------------------- | ------------------ | ------------------------------------------------------------------------ |
| label                | string                                              | -                  | Libellé de la liste.                                                     |
| options              | { value: string; label: string }[]                  | []                 | Options de la liste.                                                     |
| value                | string \| string[]                                  | -                  | Valeur choisie, à lier avec `v-model:value`. Un tableau avec `multiple`. |
| defaultValue         | string \| string[]                                  | -                  | Valeur initiale, sans `v-model:value`.                                   |
| multiple             | boolean                                             | false              | Permet de choisir plusieurs options.                                     |
| withSelectAll        | boolean                                             | true               | Ajoute « Sélectionner tout », avec `multiple`.                           |
| optionToDisplay      | first-selected \| last-selected \| highest-selected | "highest-selected" | Option affichée dans le champ, avec `multiple`.                          |
| placeholder          | string                                              | -                  | Texte affiché sans sélection.                                            |
| showResetButton      | boolean                                             | false              | Affiche un bouton pour effacer la sélection.                             |
| variant              | default \| visibly-selected                         | "default"          | `visibly-selected` met en avant l'option choisie.                        |
| showLabel            | boolean                                             | true               | Affiche le libellé. Sinon, il est réservé aux lecteurs d'écran.          |
| labelPosition        | top \| side                                         | "top"              | Position du libellé.                                                     |
| required             | boolean                                             | false              | Marque la liste comme obligatoire.                                       |
| showLabelRequirement | boolean                                             | false              | Affiche l'indication « obligatoire » ou « optionnel ».                   |
| assistiveTextLabel   | string                                              | -                  | Texte d'aide.                                                            |
| assistiveAppearance  | description \| error \| success \| link             | "description"      | Apparence du texte d'aide.                                               |
| showAssistiveIcon    | boolean                                             | false              | Affiche l'icône du texte d'aide.                                         |
| assistiveTextLink    | string                                              | -                  | Adresse du texte d'aide, avec l'apparence `link`.                        |
| isError              | boolean                                             | false              | Applique le style d'erreur.                                              |
| errorMessage         | string                                              | -                  | Remplace le texte d'aide en cas d'erreur.                                |
| disabled             | boolean                                             | false              | Désactive la liste.                                                      |
| readonly             | boolean                                             | false              | Empêche la modification.                                                 |
| width                | number \| string                                    | "350px"            | Largeur du composant.                                                    |
| maxHeight            | number \| string                                    | -                  | Hauteur maximale de la liste ouverte.                                    |
| compactSpacing       | boolean                                             | false              | Réduit la hauteur du champ.                                              |
| id                   | string                                              | généré             | Identifiant du champ.                                                    |

## Évènements

| Nom          | Type                                | Description                                           |
| ------------ | ----------------------------------- | ----------------------------------------------------- |
| update:value | (value: string \| string[]) => void | Émis lorsque la sélection change.                     |
| clear        | () => void                          | Émis lorsque la sélection est effacée avec le bouton. |

## Slots

| Nom    | Description                            |
| ------ | -------------------------------------- |
| header | Contenu affiché au-dessus des options. |
| footer | Contenu affiché sous les options.      |
| body   | Remplace les options.                  |

## Éléments exposés

| Nom     | Type                   | Description                                |
| ------- | ---------------------- | ------------------------------------------ |
| element | HTMLDivElement \| null | Champ, accessible par une ref de template. |

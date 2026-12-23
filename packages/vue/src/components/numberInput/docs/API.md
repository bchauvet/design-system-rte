## Props

| Nom                  | Type                                    | Valeur par défaut | Description                                                             |
| -------------------- | --------------------------------------- | ----------------- | ----------------------------------------------------------------------- |
| value                | number \| null                          | -                 | Valeur du champ, `null` s'il est vide, à lier avec `v-model:value`.     |
| defaultValue         | number \| null                          | -                 | Valeur initiale, reprise lorsque le champ est laissé vide.              |
| label                | string                                  | -                 | Libellé du champ. Sans libellé, donnez un `ariaLabel`.                  |
| labelPosition        | top \| side                             | "top"             | Position du libellé.                                                    |
| min                  | number                                  | 0                 | Valeur minimale. Une valeur négative autorise la saisie du signe moins. |
| max                  | number                                  | -                 | Valeur maximale.                                                        |
| step                 | number                                  | 1                 | Pas des boutons, des flèches et de la molette.                          |
| decimalPrecision     | number                                  | 0                 | Nombre de décimales.                                                    |
| locale               | string                                  | "fr-FR"           | Langue, qui détermine le séparateur décimal.                            |
| unit                 | string                                  | -                 | Unité affichée après la valeur.                                         |
| appearance           | brand \| neutral                        | "brand"           | Apparence des boutons.                                                  |
| incrementPosition    | right \| sides                          | "right"           | Position des boutons.                                                   |
| compactSpacing       | boolean                                 | false             | Réduit la hauteur du champ.                                             |
| width                | string                                  | "184px"           | Largeur totale.                                                         |
| isError              | boolean                                 | false             | Met le champ en erreur.                                                 |
| errorMessage         | string                                  | -                 | Message affiché lorsque `isError` vaut `true`.                          |
| rangeErrorMessages   | NumberInputRangeErrorMessages           | -                 | Messages affichés hors des bornes.                                      |
| assistiveTextLabel   | string                                  | -                 | Texte d'aide.                                                           |
| assistiveAppearance  | description \| error \| success \| link | "description"     | Apparence du texte d'aide.                                              |
| showAssistiveIcon    | boolean                                 | false             | Affiche l'icône du texte d'aide.                                        |
| required             | boolean                                 | false             | Indique un champ obligatoire.                                           |
| showLabelRequirement | boolean                                 | false             | Écrit « (obligatoire) » ou « (facultatif) » à côté du libellé.          |
| disabled             | boolean                                 | false             | Désactive le champ.                                                     |
| readOnly             | boolean                                 | false             | Empêche la modification du champ.                                       |
| placeholder          | string                                  | -                 | Texte indicatif.                                                        |
| name                 | string                                  | -                 | Nom du champ.                                                           |
| ariaLabel            | string                                  | -                 | Nom accessible, sans `label`.                                           |
| ariaLabelledby       | string                                  | -                 | Identifiant de l'élément qui nomme le champ.                            |
| id                   | string                                  | généré            | Identifiant du champ.                                                   |

`class`, `style` et `title` s'appliquent au conteneur. Les autres attributs sont transmis à l'élément `<input>`.

## Évènements

| Nom          | Type                            | Description                 |
| ------------ | ------------------------------- | --------------------------- |
| update:value | (value: number \| null) => void | Émis à chaque modification. |

## Éléments exposés

| Nom     | Type                     | Description                                        |
| ------- | ------------------------ | -------------------------------------------------- |
| element | HTMLInputElement \| null | Élément natif, accessible par une ref de template. |

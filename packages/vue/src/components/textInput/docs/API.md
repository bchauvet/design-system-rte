## Props

| Nom                  | Type                                    | Valeur par défaut | Description                                                                   |
| -------------------- | --------------------------------------- | ----------------- | ----------------------------------------------------------------------------- |
| value                | string                                  | -                 | Valeur du champ, à lier avec `v-model:value`.                                 |
| defaultValue         | string                                  | -                 | Valeur initiale, sans `v-model:value`.                                        |
| label                | string                                  | -                 | Libellé du champ.                                                             |
| labelPosition        | top \| side                             | "top"             | Position du libellé.                                                          |
| required             | boolean                                 | false             | Rend le champ obligatoire.                                                    |
| showLabelRequirement | boolean                                 | false             | Écrit « (obligatoire) » ou « (facultatif) » à côté du libellé.                |
| placeholder          | string                                  | -                 | Texte indicatif, masqué si le champ est désactivé ou en lecture seule.        |
| maxLength            | number                                  | -                 | Nombre maximal de caractères.                                                 |
| showCounter          | boolean                                 | false             | Affiche le nombre de caractères, avec `maxLength`.                            |
| disabled             | boolean                                 | false             | Désactive le champ.                                                           |
| readOnly             | boolean                                 | false             | Empêche la modification du champ.                                             |
| width                | string                                  | "300px"           | Largeur du champ.                                                             |
| compactSpacing       | boolean                                 | false             | Réduit la hauteur du champ.                                                   |
| leftIcon             | string                                  | -                 | Icône à gauche. Remplacée par une icône d'erreur lorsque `error` vaut `true`. |
| rightIconAction      | clean \| visibilityOn \| visibilityOff  | -                 | Bouton à droite : effacer, ou afficher et masquer le texte.                   |
| error                | boolean                                 | false             | Met le champ en erreur.                                                       |
| errorMessage         | string                                  | -                 | Message affiché à la place du texte d'aide lorsque `error` vaut `true`.       |
| assistiveTextLabel   | string                                  | -                 | Texte d'aide.                                                                 |
| assistiveAppearance  | description \| error \| success \| link | "description"     | Apparence du texte d'aide.                                                    |
| showAssistiveIcon    | boolean                                 | false             | Affiche l'icône du texte d'aide.                                              |
| id                   | string                                  | généré            | Identifiant du champ.                                                         |

`class`, `style` et `title` s'appliquent au conteneur. Les autres attributs sont transmis à l'élément `<input>`.

## Évènements

| Nom            | Type                    | Description                       |
| -------------- | ----------------------- | --------------------------------- |
| update:value   | (value: string) => void | Émis à chaque modification.       |
| enterKeyDown   | (value: string) => void | Émis à l'appui sur Entrée.        |
| rightIconClick | () => void              | Émis au clic du bouton de droite. |

## Éléments exposés

| Nom     | Type                     | Description                                        |
| ------- | ------------------------ | -------------------------------------------------- |
| element | HTMLInputElement \| null | Élément natif, accessible par une ref de template. |

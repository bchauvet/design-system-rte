## Props

| Nom                     | Type                                    | Valeur par défaut | Description                                                                    |
| ----------------------- | --------------------------------------- | ----------------- | ------------------------------------------------------------------------------ |
| value                   | string                                  | -                 | Valeur du champ, à lier avec `v-model:value`.                                  |
| defaultValue            | string                                  | -                 | Valeur initiale, sans `v-model:value`.                                         |
| label                   | string                                  | -                 | Libellé du champ.                                                              |
| labelPosition           | top \| side                             | "top"             | Position du libellé.                                                           |
| required                | boolean                                 | false             | Rend le champ obligatoire.                                                     |
| showLabelRequirement    | boolean                                 | false             | Écrit « (obligatoire) » ou « (facultatif) » à côté du libellé.                 |
| placeholder             | string                                  | -                 | Texte indicatif, masqué si le champ est désactivé ou en lecture seule.         |
| maxLength               | number                                  | -                 | Nombre maximal de caractères.                                                  |
| showCounter             | boolean                                 | false             | Affiche le nombre de caractères, avec `maxLength`.                             |
| disabled                | boolean                                 | false             | Désactive le champ.                                                            |
| readOnly                | boolean                                 | false             | Empêche la modification du champ.                                              |
| width                   | string \| number                        | "350px"           | Largeur de la zone de texte.                                                   |
| resizeable              | boolean                                 | true              | Permet de modifier la hauteur.                                                 |
| assistiveTextLabel      | string                                  | -                 | Texte d'aide.                                                                  |
| assistiveTextAppearance | description \| error \| success \| link | "description"     | Apparence du texte d'aide.                                                     |
| assistiveTextLink       | string                                  | -                 | Adresse du texte d'aide, avec l'apparence `link`.                              |
| errorMessage            | string                                  | -                 | Message affiché à la place du texte d'aide lorsque `aria-invalid` vaut `true`. |
| labelId                 | string                                  | -                 | Identifiant du libellé.                                                        |
| ariaLabelledby          | string                                  | -                 | Identifiant de l'élément qui nomme la zone de texte.                           |
| id                      | string                                  | généré            | Identifiant de la zone de texte.                                               |

`class`, `style` et `title` s'appliquent au conteneur. Les autres attributs sont transmis à l'élément `<textarea>` (`rows`, `name`, `aria-invalid`…).

## Évènements

| Nom          | Type                    | Description                 |
| ------------ | ----------------------- | --------------------------- |
| update:value | (value: string) => void | Émis à chaque modification. |

## Éléments exposés

| Nom     | Type                        | Description                                        |
| ------- | --------------------------- | -------------------------------------------------- |
| element | HTMLTextAreaElement \| null | Élément natif, accessible par une ref de template. |

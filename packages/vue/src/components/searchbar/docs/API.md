## Props

| Nom             | Type                 | Valeur par défaut | Description                                                               |
| --------------- | -------------------- | ----------------- | ------------------------------------------------------------------------- |
| value           | string               | -                 | Texte recherché, à lier avec `v-model:value`.                             |
| label           | string               | "Rechercher"      | Texte indicatif et nom accessible du champ et du bouton.                  |
| appearance      | primary \| secondary | "primary"         | `primary` affiche un bouton de recherche, `secondary` une icône à gauche. |
| compactSpacing  | boolean              | false             | Réduit la hauteur du champ.                                               |
| showResetButton | boolean              | true              | Affiche un bouton pour effacer le texte.                                  |
| assistiveText   | string               | -                 | Texte d'aide.                                                             |
| disabled        | boolean              | false             | Désactive la recherche.                                                   |
| width           | string               | -                 | Largeur du champ.                                                         |
| id              | string               | généré            | Identifiant du champ.                                                     |

`class`, `style` et `title` s'appliquent au conteneur. Les autres attributs sont transmis à l'élément `<input>`.

## Évènements

| Nom          | Type                    | Description                                                  |
| ------------ | ----------------------- | ------------------------------------------------------------ |
| update:value | (value: string) => void | Émis à chaque modification.                                  |
| search       | (value: string) => void | Émis au clic du bouton de recherche ou à l'appui sur Entrée. |
| clear        | () => void              | Émis lorsque le texte est effacé avec le bouton.             |

## Éléments exposés

| Nom     | Type                     | Description                                        |
| ------- | ------------------------ | -------------------------------------------------- |
| element | HTMLInputElement \| null | Élément natif, accessible par une ref de template. |

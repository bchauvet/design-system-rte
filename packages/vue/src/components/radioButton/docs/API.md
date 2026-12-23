## Props

| Nom             | Type    | Valeur par défaut | Description                                                       |
| --------------- | ------- | ----------------- | ----------------------------------------------------------------- |
| value           | string  | -                 | Valeur du bouton.                                                 |
| groupName       | string  | -                 | Nom du groupe : un seul bouton par groupe est sélectionné.        |
| labelText       | string  | -                 | Libellé visible.                                                  |
| isChecked       | boolean | -                 | État du bouton. Sans cette prop, le navigateur gère la sélection. |
| descriptionText | string  | -                 | Texte affiché sous le libellé.                                    |
| isError         | boolean | false             | Applique le style d'erreur.                                       |
| errorText       | string  | -                 | Message affiché lorsque `isError` vaut `true`.                    |
| isDisabled      | boolean | false             | Désactive le bouton.                                              |
| isReadOnly      | boolean | false             | Empêche la modification de l'état.                                |
| ariaLabel       | string  | -                 | Nom accessible, sans `labelText`.                                 |
| ariaLabelledby  | string  | -                 | Identifiant de l'élément qui nomme le bouton.                     |
| ariaDescribedby | string  | -                 | Identifiant d'une description supplémentaire.                     |
| id              | string  | généré            | Identifiant de l'élément `<input>`.                               |

`class`, `style` et `title` s'appliquent au conteneur. Les autres attributs sont transmis à l'élément `<input>`.

## Évènements

| Nom    | Type                   | Description                             |
| ------ | ---------------------- | --------------------------------------- |
| change | (event: Event) => void | Émis lorsque le bouton est sélectionné. |

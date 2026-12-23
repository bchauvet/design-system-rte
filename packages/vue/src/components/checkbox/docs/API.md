## Props

| Nom             | Type    | Valeur par défaut | Description                                                        |
| --------------- | ------- | ----------------- | ------------------------------------------------------------------ |
| checked         | boolean | -                 | État de la case, à lier avec `v-model:checked`.                    |
| defaultChecked  | boolean | false             | État initial, sans `v-model:checked`.                              |
| labelText       | string  | -                 | Libellé visible. Sans libellé, donnez un `aria-label`.             |
| descriptionText | string  | -                 | Texte secondaire, sous le libellé.                                 |
| isError         | boolean | false             | Applique le style d'erreur.                                        |
| errorText       | string  | -                 | Message affiché sous la description lorsque `isError` vaut `true`. |
| isDisabled      | boolean | false             | Désactive la case.                                                 |
| isReadOnly      | boolean | false             | Affiche l'état sans permettre de le modifier.                      |
| indeterminate   | boolean | false             | Affiche l'état indéterminé.                                        |
| id              | string  | généré            | Identifiant de la case.                                            |

`class`, `style` et `title` s'appliquent au conteneur. Les autres attributs (`name`, `value`, `aria-label`…) sont transmis à l'élément `<input>`.

## Évènements

| Nom            | Type                       | Description                 |
| -------------- | -------------------------- | --------------------------- |
| update:checked | (checked: boolean) => void | Émis lorsque l'état change. |

## Props

| Nom            | Type             | Valeur par défaut | Description                                      |
| -------------- | ---------------- | ----------------- | ------------------------------------------------ |
| checked        | boolean          | -                 | État du switch, à lier avec `v-model:checked`.   |
| defaultChecked | boolean          | false             | État initial, sans `v-model:checked`.            |
| label          | string           | -                 | Libellé affiché, qui nomme aussi le switch.      |
| ariaLabel      | string           | -                 | Nom accessible, sans `label`.                    |
| ariaLabelledby | string           | -                 | Identifiant de l'élément qui nomme le switch.    |
| appearance     | brand \| neutral | "brand"           | Apparence visuelle du switch.                    |
| showIcon       | boolean          | true              | Affiche l'icône `check` ou `close` selon l'état. |
| disabled       | boolean          | false             | Désactive le switch.                             |
| readOnly       | boolean          | false             | Empêche la modification de l'état.               |
| id             | string           | généré            | Identifiant de l'élément `<input>`.              |

`class`, `style` et `title` s'appliquent au conteneur. Les autres attributs sont transmis à l'élément `<input>`.

## Évènements

| Nom            | Type                       | Description                 |
| -------------- | -------------------------- | --------------------------- |
| update:checked | (checked: boolean) => void | Émis lorsque l'état change. |

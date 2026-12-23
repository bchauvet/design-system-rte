## Props

| Nom                | Type                                   | Valeur par défaut | Description                                                                                               |
| ------------------ | -------------------------------------- | ----------------- | --------------------------------------------------------------------------------------------------------- |
| iconButtons        | IconButtonItem[]                       | -                 | Au moins deux boutons.                                                                                    |
| selectionMode      | single \| single-strict \| multiple    | -                 | `single` accepte zéro ou un bouton sélectionné, `single-strict` toujours un, `multiple` autant que voulu. |
| selectedId         | string \| null                         | -                 | Bouton sélectionné, à lier avec `v-model:selected-id`. Modes `single` et `single-strict`.                 |
| defaultSelectedId  | string \| null                         | -                 | Sélection initiale, sans `v-model:selected-id`.                                                           |
| selectedIds        | string[]                               | -                 | Boutons sélectionnés, à lier avec `v-model:selected-ids`. Mode `multiple`.                                |
| defaultSelectedIds | string[]                               | -                 | Sélection initiale, sans `v-model:selected-ids`.                                                          |
| ariaLabel          | string                                 | -                 | Nom accessible du groupe.                                                                                 |
| orientation        | horizontal \| vertical                 | "horizontal"      | Disposition des boutons.                                                                                  |
| tooltipPosition    | auto \| top \| bottom \| left \| right | "top"             | Position des infobulles.                                                                                  |
| appearance         | brand \| neutral                       | "brand"           | Apparence visuelle.                                                                                       |
| isCompact          | boolean                                | false             | Réduit la taille des boutons.                                                                             |
| isDisabled         | boolean                                | false             | Désactive tous les boutons.                                                                               |

### IconButtonItem

| Nom        | Type    | Valeur par défaut | Description                             |
| ---------- | ------- | ----------------- | --------------------------------------- |
| name       | string  | -                 | Nom de l'icône.                         |
| label      | string  | -                 | Nom accessible et texte de l'infobulle. |
| id         | string  | valeur de `name`  | Identifiant du bouton.                  |
| isDisabled | boolean | false             | Désactive le bouton.                    |

## Évènements

| Nom                | Type                         | Description                                                            |
| ------------------ | ---------------------------- | ---------------------------------------------------------------------- |
| update:selectedId  | (id: string \| null) => void | Émis lorsque la sélection change, en mode `single` ou `single-strict`. |
| update:selectedIds | (ids: string[]) => void      | Émis lorsque la sélection change, en mode `multiple`.                  |

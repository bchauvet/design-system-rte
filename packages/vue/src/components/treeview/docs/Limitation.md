- Les identifiants doivent être différents dans une même arborescence.
- Tous les enfants sont présents dans la page, même lorsqu'ils sont masqués.

## Différences avec React

- Les éléments cochés sont accessibles avec `v-model:checked-ids`, et `openChange` est émis. Le composant React ne communique ni l'un ni l'autre.
- La case à cocher a le rôle `checkbox`, et chaque élément est nommé par son seul libellé.
- `disabled` s'applique à chaque élément du menu d'action.
- L'arborescence reste accessible au clavier lorsque `items` change.

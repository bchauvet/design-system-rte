- Sans `labelText`, la description et le message d'erreur ne s'affichent pas.
- L'état indéterminé est visuel : la case vaut toujours cochée ou non cochée.

## Différences avec React

- `id` est facultatif.
- La description et le message d'erreur sont reliés à la case pour les lecteurs d'écran, et `isError` la déclare invalide.
- En lecture seule, un clic déclenché par un script ne change pas l'état.
- `class`, `style` et `title` s'appliquent au conteneur, et non à l'élément `<input>`.

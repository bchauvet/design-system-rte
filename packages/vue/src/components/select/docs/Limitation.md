- La valeur doit être un tableau avec `multiple`, et une chaîne sinon : dans le cas contraire, le composant ne s'affiche pas et un avertissement est signalé dans la console.
- L'effacement donne une chaîne vide, ou un tableau vide avec `multiple`.
- Le composant n'est pas un champ de formulaire natif : sa valeur n'est pas envoyée avec un `<form>`.

## Différences avec React

- `header`, `footer` et `body` sont des slots.
- Le champ est nommé par son libellé, et le bouton d'effacement a un nom.
- L'option affichée ne peut pas être retirée lorsque la liste est désactivée ou en lecture seule.
- Une liste sans option affiche « Aucune option disponible ».
- Flèche bas ouvre la liste.

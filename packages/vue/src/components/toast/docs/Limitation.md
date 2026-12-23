- Un `Toast` hors d'un `ToastQueueProvider` provoque une erreur.
- Le message est limité à deux lignes. Pour un texte plus long, utilisez `Banner`.
- Le bouton de fermeture reste affiché avec un bouton d'action ou sans `autoDismiss`, même si `closable` vaut `false`.
- Le survol et le focus suspendent le délai de fermeture.

## Différences avec React

- `close` n'est pas émis lorsque le parent ferme le toast, ni pour un toast fermé dès le départ.
- Un toast qui change de type garde une seule place dans la file, et la quitte lorsque le composant est démonté.

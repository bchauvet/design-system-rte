- La modale ne se ferme pas d'elle-même : liez `isOpen` ou écoutez `close`.
- Échap demande toujours la fermeture, même si `closeOnOverlayClick` vaut `false`.
- Un titre trop long est tronqué.

## Différences avec React

- `primaryButton` et `secondaryButton` sont des slots.
- `id` est facultatif.
- Échap n'a d'effet que si la modale est ouverte. Avec plusieurs éléments ouverts, il ne ferme que le dernier.
- Le défilement de la page retrouve son réglage d'origine à la fermeture.

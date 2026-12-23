## Props

| Nom          | Type             | Valeur par défaut | Description                                                      |
| ------------ | ---------------- | ----------------- | ---------------------------------------------------------------- |
| activePage   | number           | -                 | Page courante, à partir de 1, à lier avec `v-model:active-page`. |
| totalPages   | number           | -                 | Nombre total de pages.                                           |
| appearance   | brand \| neutral | "neutral"         | Variante visuelle.                                               |
| hasGoToFirst | boolean          | true              | Affiche le contrôle « première page ».                           |
| hasGoToPrev  | boolean          | true              | Affiche le contrôle « page précédente ».                         |
| hasGoToNext  | boolean          | true              | Affiche le contrôle « page suivante ».                           |
| hasGoToLast  | boolean          | true              | Affiche le contrôle « dernière page ».                           |
| ariaLabel    | string           | "Pagination"      | Nom accessible de la navigation.                                 |

## Évènements

| Nom               | Type                   | Description                                                         |
| ----------------- | ---------------------- | ------------------------------------------------------------------- |
| update:activePage | (page: number) => void | Émis lorsque la page change. Équivalent de `onPageChange` en React. |

## Props

| Nom             | Type                                                            | Valeur par défaut | Description                                                        |
| --------------- | --------------------------------------------------------------- | ----------------- | ------------------------------------------------------------------ |
| alt             | string                                                          | -                 | Texte alternatif de l'image.                                       |
| ariaLabel       | string                                                          | "Avatar button"   | Libellé accessible du bouton lorsque `click` est écouté.           |
| colorType       | neutral \| brand \| decorative                                  | "neutral"         | Type de couleur utilisé pour les layouts autres que `image`.       |
| decorativeColor | DecorativeColor                                                 | -                 | Couleur décorative lorsque `colorType` vaut `decorative`.          |
| id              | string                                                          | -                 | Identifiant HTML de l'avatar.                                      |
| imgSrc          | string                                                          | -                 | Source de l'image lorsque `layout` vaut `image`.                   |
| initials        | string                                                          | -                 | Une ou deux initiales lorsque `layout` vaut `initials`.            |
| layout          | image \| icon \| initials                                       | "image"           | Mode de rendu de l'avatar.                                         |
| size            | 24 \| 28 \| 32 \| 36 \| 40 \| 48 \| 56 \| 64 \| 72 \| 96 \| 120 | 32                | Taille de l'avatar en pixels.                                      |
| status          | available \| away \| busy \| offline \| unknown                 | -                 | Statut affiché par un indicateur.                                  |
| type            | user \| entity                                                  | "user"            | Type représenté ; détermine l'icône utilisée avec `layout="icon"`. |

## Évènements

| Nom   | Type       | Description                                                        |
| ----- | ---------- | ------------------------------------------------------------------ |
| click | () => void | Émis au clic. Écouter cet évènement transforme l'avatar en bouton. |

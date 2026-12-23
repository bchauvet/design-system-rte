## Props

| Nom            | Type                                       | Valeur par défaut | Description                                                                      |
| -------------- | ------------------------------------------ | ----------------- | -------------------------------------------------------------------------------- |
| label          | string                                     | -                 | Libellé du Tag. Sans libellé, le Tag ne s'affiche pas.                           |
| tagType        | status \| decorative                       | "status"          | Statut, ou information décorative.                                               |
| status         | success \| information \| warning \| alert | "success"         | Statut affiché. Il détermine l'icône d'un Tag de type `status`.                  |
| color          | TagColor                                   | -                 | Couleur d'un Tag de type `decorative`.                                           |
| iconName       | string                                     | -                 | Icône d'un Tag de type `decorative`. Un nom invalide empêche l'affichage du Tag. |
| compactSpacing | boolean                                    | false             | Réduit l'espacement interne du Tag.                                              |

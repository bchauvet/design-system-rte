## Props

| Nom            | Type                | Valeur par défaut                 | Description                                                                          |
| -------------- | ------------------- | --------------------------------- | ------------------------------------------------------------------------------------ |
| width          | string              | "480px"                           | Largeur de la card (toute valeur CSS valide).                                        |
| height         | string              | "auto"                            | Hauteur de la card (toute valeur CSS valide).                                        |
| cardType       | default \| outlined | "default"                         | `default` utilise une ombre d'élévation ; `outlined` utilise une bordure sans ombre. |
| disabled       | boolean             | false                             | Désactive l'interaction. Sans effet sur une card non cliquable.                      |
| clickable      | boolean             | false                             | Dépréciée. Écoutez `click` à la place.                                               |
| role           | string              | "button" si la card est cliquable | Rôle ARIA de la card.                                                                |
| ariaLabel      | string              | -                                 | Nom accessible de la card.                                                           |
| ariaLabelledby | string              | -                                 | Identifiant de l'élément qui nomme la card.                                          |

## Évènements

| Nom   | Type       | Description                                                                             |
| ----- | ---------- | --------------------------------------------------------------------------------------- |
| click | () => void | Émis au clic, ou avec Entrée ou Espace. Écouter cet évènement rend la card interactive. |

## Slots

| Nom     | Description         |
| ------- | ------------------- |
| default | Contenu de la card. |

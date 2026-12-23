## Props

| Nom                  | Type                                   | Valeur par défaut | Description                               |
| -------------------- | -------------------------------------- | ----------------- | ----------------------------------------- |
| content              | string                                 | -                 | Texte du popover.                         |
| primaryButtonLabel   | string                                 | -                 | Libellé du bouton principal.              |
| secondaryButtonLabel | string                                 | -                 | Libellé du bouton secondaire.             |
| title                | string                                 | -                 | Titre du popover.                         |
| ariaLabel            | string                                 | -                 | Nom accessible, obligatoire sans `title`. |
| position             | auto \| top \| bottom \| left \| right | "auto"            | Position du popover.                      |
| alignment            | start \| center \| end                 | automatique       | Alignement par rapport au déclencheur.    |
| arrow                | boolean                                | true              | Affiche la flèche.                        |
| closeOnClickOutside  | boolean                                | true              | Ferme le popover au clic à l'extérieur.   |
| closeOnEscape        | boolean                                | true              | Ferme le popover avec Échap.              |
| triggerStyles        | StyleValue                             | -                 | Styles du conteneur du déclencheur.       |

Les autres attributs sont transmis au popover.

## Évènements

| Nom                  | Type       | Description                        |
| -------------------- | ---------- | ---------------------------------- |
| clickPrimaryButton   | () => void | Émis au clic du bouton principal.  |
| clickSecondaryButton | () => void | Émis au clic du bouton secondaire. |

## Slots

| Nom     | Description             |
| ------- | ----------------------- |
| default | Déclencheur du popover. |

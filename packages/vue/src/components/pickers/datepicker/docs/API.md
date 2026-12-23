## Props

| Nom                  | Type                                    | Valeur par défaut | Description                                                                              |
| -------------------- | --------------------------------------- | ----------------- | ---------------------------------------------------------------------------------------- |
| label                | string                                  | -                 | Libellé du champ.                                                                        |
| value                | Date \| null                            | -                 | Date choisie, à lier avec `v-model:value`.                                               |
| defaultValue         | Date \| null                            | -                 | Date initiale, sans `v-model:value`.                                                     |
| minDate              | Date                                    | -                 | Première date disponible.                                                                |
| maxDate              | Date                                    | -                 | Dernière date disponible.                                                                |
| disabledDates        | Date[]                                  | -                 | Dates indisponibles.                                                                     |
| hasActions           | boolean                                 | true              | Affiche les boutons Annuler et Confirmer. Sinon, le choix d'un jour ferme le calendrier. |
| cancelText           | string                                  | "Annuler"         | Texte du bouton d'annulation.                                                            |
| confirmText          | string                                  | "Confirmer"       | Texte du bouton de confirmation.                                                         |
| hasTodayButton       | boolean                                 | false             | Affiche un bouton qui choisit la date du jour.                                           |
| todayText            | string                                  | "Aujourd'hui"     | Texte de ce bouton.                                                                      |
| placeholder          | string                                  | "jj / mm / aaaa"  | Texte affiché dans le champ vide.                                                        |
| required             | boolean                                 | false             | Marque le champ comme obligatoire.                                                       |
| showLabelRequirement | boolean                                 | false             | Affiche l'indication « obligatoire » ou « optionnel ».                                   |
| assistiveTextLabel   | string                                  | -                 | Texte d'aide, masqué pendant l'ouverture du menu.                                        |
| assistiveAppearance  | description \| error \| success \| link | "description"     | Apparence du texte d'aide.                                                               |
| showAssistiveIcon    | boolean                                 | false             | Affiche l'icône du texte d'aide.                                                         |
| assistiveTextLink    | string                                  | -                 | Adresse du texte d'aide, avec l'apparence `link`.                                        |
| isError              | boolean                                 | false             | Applique le style d'erreur.                                                              |
| errorMessage         | string                                  | -                 | Remplace le texte d'aide en cas d'erreur.                                                |
| disabled             | boolean                                 | false             | Désactive le champ et efface la date.                                                    |
| readonly             | boolean                                 | false             | Empêche la modification.                                                                 |
| width                | number \| string                        | "248px"           | Largeur du composant.                                                                    |
| isCompact            | boolean                                 | false             | Réduit la hauteur du champ.                                                              |
| showResetIcon        | boolean                                 | false             | Affiche un bouton pour effacer la valeur.                                                |
| id                   | string                                  | généré            | Identifiant du champ.                                                                    |

`class`, `style` et `title` s'appliquent au conteneur. Les autres attributs sont transmis au champ.

## Évènements

| Nom          | Type                          | Description                                                                                  |
| ------------ | ----------------------------- | -------------------------------------------------------------------------------------------- |
| update:value | (value: Date \| null) => void | Émis lorsque la date change. Vaut `null` si la date est effacée, incomplète ou indisponible. |
| validate     | () => void                    | Émis lorsque la date est choisie dans le calendrier.                                         |
| cancel       | () => void                    | Émis avec le bouton d'annulation ou la touche Échap.                                         |

## Éléments exposés

| Nom     | Type                     | Description                                |
| ------- | ------------------------ | ------------------------------------------ |
| element | HTMLInputElement \| null | Champ, accessible par une ref de template. |

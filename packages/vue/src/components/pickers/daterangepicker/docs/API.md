## Props

| Nom                  | Type                                    | Valeur par défaut | Description                                                                                       |
| -------------------- | --------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------- |
| label                | string                                  | -                 | Libellé des champs.                                                                               |
| value                | [Date \| null, Date \| null] \| null    | -                 | Dates de début et de fin, à lier avec `v-model:value`.                                            |
| defaultValue         | [Date \| null, Date \| null] \| null    | -                 | Dates initiales, sans `v-model:value`.                                                            |
| minDate              | Date                                    | -                 | Première date disponible.                                                                         |
| maxDate              | Date                                    | -                 | Dernière date disponible.                                                                         |
| disabledDates        | Date[]                                  | -                 | Dates indisponibles.                                                                              |
| hasAction            | boolean                                 | false             | Affiche les boutons Annuler et Confirmer. Sinon, le choix de la seconde date ferme le calendrier. |
| hasTodayButton       | boolean                                 | false             | Affiche un bouton qui choisit la date du jour.                                                    |
| todayText            | string                                  | "Aujourd'hui"     | Texte de ce bouton.                                                                               |
| placeholder          | string                                  | "jj / mm / aaaa"  | Texte affiché dans les champs vides.                                                              |
| required             | boolean                                 | false             | Marque les champs comme obligatoires.                                                             |
| showLabelRequirement | boolean                                 | false             | Affiche l'indication « obligatoire » ou « optionnel ».                                            |
| assistiveTextLabel   | string                                  | -                 | Texte d'aide, masqué pendant l'ouverture du menu.                                                 |
| assistiveAppearance  | description \| error \| success \| link | "description"     | Apparence du texte d'aide.                                                                        |
| showAssistiveIcon    | boolean                                 | false             | Affiche l'icône du texte d'aide.                                                                  |
| assistiveTextLink    | string                                  | -                 | Adresse du texte d'aide, avec l'apparence `link`.                                                 |
| isError              | boolean                                 | false             | Applique le style d'erreur.                                                                       |
| errorMessage         | string                                  | -                 | Remplace le texte d'aide en cas d'erreur.                                                         |
| disabled             | boolean                                 | false             | Désactive les champs et efface la période.                                                        |
| readonly             | boolean                                 | false             | Empêche la modification.                                                                          |
| width                | string                                  | "490px"           | Largeur du composant, 320 px au minimum.                                                          |
| isCompact            | boolean                                 | false             | Réduit la hauteur des champs.                                                                     |
| showResetIcon        | boolean                                 | false             | Affiche un bouton pour effacer chaque date. Celui du début efface toute la période.               |
| id                   | string                                  | généré            | Base des identifiants des champs.                                                                 |

## Évènements

| Nom          | Type                                                  | Description                                                                                                           |
| ------------ | ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| update:value | (value: [Date \| null, Date \| null] \| null) => void | Émis à chaque changement d'une des dates, même avant la confirmation. Vaut `null` lorsque le composant est désactivé. |
| validate     | () => void                                            | Émis lorsque la période est confirmée, ou complétée sans boutons d'action.                                            |
| cancel       | () => void                                            | Émis lorsque la période précédente est rétablie.                                                                      |

### Éléments exposés

```ts
interface DateRangePickerExposed {
  startElement: HTMLInputElement | null;
  endElement: HTMLInputElement | null;
}
```

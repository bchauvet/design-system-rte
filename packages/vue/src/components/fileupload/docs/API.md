## Props

| Nom                  | Type                                             | Valeur par défaut                           | Description                                                                                     |
| -------------------- | ------------------------------------------------ | ------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| label                | string                                           | -                                           | Libellé du champ.                                                                               |
| buttonLabel          | string                                           | -                                           | Texte du bouton.                                                                                |
| multiple             | boolean                                          | false                                       | Ajoute les fichiers choisis à la liste au lieu de la remplacer.                                 |
| accept               | string                                           | -                                           | Types de fichiers proposés, comme l'attribut natif.                                             |
| onUpload             | (file: File) => Promise<void>                    | -                                           | Envoie un fichier. L'avancement et le résultat sont affichés d'après la promesse.               |
| uploadErrorMessage   | string \| (file: File, error: unknown) => string | "Erreur lors du téléchargement du fichier." | Message affiché lorsque l'envoi échoue.                                                         |
| errorFilesMap        | string[]                                         | []                                          | Messages d'erreur des fichiers, dans l'ordre de la liste. Une chaîne vide signifie sans erreur. |
| showLabel            | boolean                                          | true                                        | Affiche le libellé. Sinon, il est réservé aux lecteurs d'écran.                                 |
| required             | boolean                                          | false                                       | Marque le champ comme obligatoire.                                                              |
| showLabelRequirement | boolean                                          | false                                       | Affiche l'indication « obligatoire » ou « optionnel ».                                          |
| assistiveTextLabel   | string                                           | -                                           | Texte d'aide.                                                                                   |
| showAssistiveText    | boolean                                          | true                                        | Affiche le texte d'aide.                                                                        |
| assistiveAppearance  | description \| error \| success \| link          | "description"                               | Apparence du texte d'aide.                                                                      |
| showAssistiveIcon    | boolean                                          | false                                       | Affiche l'icône du texte d'aide.                                                                |
| assistiveTextLink    | string                                           | -                                           | Adresse du texte d'aide, avec l'apparence `link`.                                               |
| isError              | boolean                                          | false                                       | Applique le style d'erreur au texte d'aide.                                                     |
| disabled             | boolean                                          | false                                       | Désactive le champ.                                                                             |
| compactSpacing       | boolean                                          | false                                       | Réduit la taille du composant.                                                                  |
| id                   | string                                           | généré                                      | Identifiant de l'élément `<input>`.                                                             |

## Évènements

| Nom          | Type                    | Description                                                             |
| ------------ | ----------------------- | ----------------------------------------------------------------------- |
| change       | (files: File[]) => void | Émis avec toute la liste, lorsque des fichiers sont ajoutés ou retirés. |
| removingFile | (file: File) => void    | Émis lorsqu'un fichier est retiré.                                      |

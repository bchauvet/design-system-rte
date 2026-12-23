- Le composant ne valide ni le type, ni la taille, ni le nombre de fichiers.
- Le texte d'aide est masqué tant qu'un fichier est en erreur.
- La largeur par défaut est de 128 px : définissez-la avec `class` ou `style`.

## Différences avec React

- `change` donne toujours la liste complète. Avec `multiple`, le composant React ne donne que les fichiers ajoutés.
- `showLabel` masque le libellé.
- Une chaîne vide dans `errorFilesMap` signifie que le fichier est valide.
- `id` est facultatif.

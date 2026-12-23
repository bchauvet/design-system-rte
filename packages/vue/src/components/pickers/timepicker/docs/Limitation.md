- Les heures vont de 00 à 23.
- L'ouverture du menu complète l'heure : les nombres vides deviennent `00`.
- Le pas ne s'applique pas à la saisie : 07 reste possible avec un pas de 15.
- Le composant ne s'affiche pas, avec un avertissement dans la console, en lecture seule avec une heure incomplète, ou en erreur sans texte d'aide ni message.
- Sans les secondes, `ss` vaut `00` dès que l'heure est renseignée.

## Différences avec React

- Le libellé est affiché par défaut, et il nomme le champ.
- Haut et Bas modifient aussi le nombre choisi dans le champ, et non seulement dans le menu.
- Un nombre trop grand saisi dans le menu est ramené au maximum.
- En dessous de zéro, les valeurs reprennent au dernier multiple du pas : 45 et non 59 avec un pas de 15.
- `errorMessage` suffit en cas d'erreur, et les secondes masquées ne sont pas exigées en lecture seule.
- Les champs et les boutons du menu sont nommés, en français.
- `id` est facultatif, et la saisie fonctionne avec un clavier virtuel.

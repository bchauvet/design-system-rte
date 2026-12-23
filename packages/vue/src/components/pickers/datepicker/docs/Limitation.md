- Le format JJ / MM / AAAA et la langue du calendrier, le français, ne sont pas configurables.
- Pendant la saisie de l'année, `update:value` est émis à chaque chiffre : `2` donne l'an 2, `20` l'an 20.
- Une date indisponible peut être saisie : elle reste affichée, mais la valeur est `null`.
- Le changement de mois déplace aussi la date choisie. Elle n'est retenue qu'à la confirmation.
- La date émise est à minuit, heure locale.

## Différences avec React

- Une date incomplète reste affichée. Dans le composant React contrôlé, elle est effacée dès qu'un nombre manque.
- Un jour supérieur à 3 ou un mois supérieur à 1 passe au nombre suivant sans second chiffre.
- `validate` est émis après `update:value`.
- Le calendrier s'ouvre sur une période disponible, et les flèches passent les jours indisponibles d'un mois à l'autre.
- La navigation par décennie avance de dix ans, et non de onze.
- Les dates passées en props ne sont pas modifiées.
- `id` est facultatif, et la saisie fonctionne avec un clavier virtuel.

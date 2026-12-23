- Le format JJ / MM / AAAA et la langue du calendrier, le français, ne sont pas configurables.
- Le calendrier n'accepte pas une fin antérieure au début, mais la saisie ne le vérifie pas : validez la période avant de l'utiliser.
- Une période peut contenir des dates indisponibles.
- Les textes Annuler et Confirmer ne sont pas configurables.

## Différences avec React

- Une date incomplète reste affichée pendant la saisie.
- Annuler rétablit la période affichée à l'ouverture, y compris les dates saisies au clavier.
- Si seule la date de fin est connue, le choix du début complète la période au lieu d'effacer la fin.
- `validate` est émis après `update:value`.
- Chaque jour est annoncé avec sa date complète, et la grille du calendrier a des lignes.
- Les dates passées en props ne sont pas modifiées.
- `id` est facultatif, et la saisie fonctionne avec un clavier virtuel.

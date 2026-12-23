- Sous 1024 px de large, l'en-tête mobile remplace la navigation, les boutons et l'avatar : reprenez les entrées utiles dans `mobileMenuItems`.
- `showAtScrollUp` suit le défilement de la fenêtre, et non celui d'un conteneur.

## Différences avec React

- `leftSectionContent`, `rightSectionContent` et `mobileMenuContent` sont des slots.
- La recherche a les mêmes props et émet les mêmes évènements sur mobile et sur ordinateur. Sa valeur se lie avec `v-model:search-value`.
- Le menu mobile s'ouvre sans code du parent.
- `homeLink` s'applique aussi sur mobile, et le logo est décoratif à côté du nom de l'application.

- `Tab` n'affiche pas les panneaux : reliez l'`id` de chacun au `panelId` de son onglet.
- Sans sélection valide, le premier onglet actif est sélectionné.
- `overflowType="dropdown"` n'a d'effet qu'à l'horizontale.
- Un onglet désactivé n'affiche pas de badge.

## Différences avec React

- Les flèches de défilement apparaissent aussi lorsque les onglets ou la largeur du conteneur changent.
- Un onglet sans `label` est nommé par son `ariaLabel` dans le menu.

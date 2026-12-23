- Le composant s'adapte à la largeur de son conteneur, qui doit être définie.
- `DynamicTab` n'affiche pas de panneaux : affichez le contenu selon `selectedTabId`.

## Différences avec React

- Les onglets suivent les changements de `options` faits par le parent.
- Le composant ne prend pas le focus à son affichage. Lorsqu'on y entre avec Tab, l'onglet sélectionné le reste.
- Au clavier, une pression sur une flèche déplace l'onglet d'une position.
- Les boutons sont nommés en français.
- Un titre composé d'espaces est ignoré, et les espaces autour du titre sont retirés.

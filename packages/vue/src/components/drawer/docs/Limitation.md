- Le drawer ne se ferme pas de lui-même : liez `isOpen` ou écoutez `close`. Les boutons du pied ne le ferment pas.
- Un drawer mal configuré reste fermé et une erreur est signalée dans la console : le slot `content` est obligatoire, ainsi que `title` ou `header`, `primaryButtonLabel` ou `footer`, et `ariaLabel` sans l'en-tête par défaut. Le slot par défaut est obligatoire en position `responsive` et interdit en position `modal`.

## Différences avec React

- `header`, `content` et `footer` sont des slots.
- Avec `v-model:is-open`, le bouton de `isCollapsible` ouvre et ferme le drawer sans écouter `clickToggle`. N'utilisez pas les deux pour changer `isOpen`.
- En position `responsive`, un drawer mal configuré laisse affiché le contenu de la page.
- Le bouton d'ouverture s'appelle « Open drawer » et non « Close drawer ». Le focus passe d'un bouton à l'autre en position `responsive`.
- Échap n'a d'effet que si le drawer est ouvert. Avec plusieurs éléments ouverts, il ne concerne que le dernier.
- Le défilement de la page retrouve son réglage d'origine à la fermeture.

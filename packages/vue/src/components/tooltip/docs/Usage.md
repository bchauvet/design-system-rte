### Sur un texte

```vue-html
<Tooltip label="Réseau de Transport d'Électricité"><span>RTE</span></Tooltip>
```

### Sur un élément interactif

Désactivez `shouldFocusTrigger` : l'élément garde son focus, sans arrêt supplémentaire au clavier.

```vue-html
<Tooltip label="Supprimer" :should-focus-trigger="false">
  <IconButton name="delete" aria-label="Supprimer" />
</Tooltip>
```

### Sur un texte tronqué

```vue-html
<Tooltip :label="name" show-on-ellipsis><div class="truncated">{{ name }}</div></Tooltip>
```

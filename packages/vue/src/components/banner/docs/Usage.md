### Fermeture

```vue-html
<Banner v-model:is-open="isOpen" message="Une nouvelle version est disponible." closable />
```

### Action

```vue-html
<Banner message="Une nouvelle version est disponible." action-label="Voir les détails" @action="showDetails" />
```

### Erreur

Une bannière d'erreur prend le focus lorsqu'elle s'affiche.

```vue-html
<Banner type="error" title="Erreur" message="L'application est indisponible." />
```

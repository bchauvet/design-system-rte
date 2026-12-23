Le bouton n'a pas de texte visible : donnez-lui toujours un `aria-label`.

### Hiérarchies

```vue-html
<IconButton name="settings" hierarchy="primary" aria-label="Paramètres" />
<IconButton name="settings" hierarchy="secondary" aria-label="Paramètres" />
<IconButton name="settings" hierarchy="text" aria-label="Paramètres" />
<IconButton name="settings" hierarchy="transparent" aria-label="Paramètres" />
```

### Tailles

```vue-html
<IconButton name="settings" size="s" aria-label="Paramètres" />
<IconButton name="settings" size="l" compact-spacing aria-label="Paramètres" />
```

### Badge

```vue-html
<IconButton name="notification" badge-content="number" :badge-count="3" aria-label="Notifications" />
```

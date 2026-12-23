### Orientation

Le Divider est horizontal par défaut. Pour l'afficher verticalement, utilisez `orientation="vertical"` dans un conteneur dont la hauteur est définie.

```vue-html
<Divider orientation="horizontal" />
<div style="height: 100px">
  <Divider orientation="vertical" />
</div>
```

### Épaisseurs

```vue-html
<Divider thickness="light" />
<Divider thickness="medium" />
<Divider thickness="bold" />
```

### Apparences

```vue-html
<Divider appearance="neutral" />
<Divider appearance="brand" />
<Divider appearance="inverse" />
```

### Extrémités

Les extrémités sont arrondies par défaut. Utilisez `end-point="square"` pour des extrémités droites.

```vue-html
<Divider end-point="square" />
```

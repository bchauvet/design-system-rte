### Badge indépendant

Lorsque le slot par défaut est vide, le Badge est rendu comme un composant indépendant. Il peut afficher un nombre, une icône ou un état vide.

```vue-html
<Badge badge-type="brand" size="m" content="number" :count="1" />
```

### Badge en superposition

Pour afficher le Badge en superposition d'un élément, placez cet élément dans le slot par défaut. Le Badge et son contenu sont alors rendus dans un même conteneur.

```vue-html
<Badge badge-type="brand" size="m" content="number" :count="1">
  <span>Élément avec Badge</span>
</Badge>
```

### Tailles

```vue-html
<Badge badge-type="brand" content="empty" size="xs">
  <!-- contenu -->
</Badge>
<Badge badge-type="brand" content="empty" size="s">
  <!-- contenu -->
</Badge>
<Badge badge-type="brand" content="empty" size="m">
  <!-- contenu -->
</Badge>
<Badge badge-type="brand" content="empty" size="l">
  <!-- contenu -->
</Badge>
```

### Variantes de type

```vue-html
<Badge badge-type="brand" content="number" :count="1" size="m">
  <!-- contenu -->
</Badge>
<Badge badge-type="neutral" content="number" :count="1" size="m">
  <!-- contenu -->
</Badge>
<Badge badge-type="indicator" content="number" :count="1" size="m">
  <!-- contenu -->
</Badge>
```

### Variantes de contenu

```vue-html
<Badge badge-type="brand" content="number" :count="1" size="xs">
  <!-- contenu -->
</Badge>
<Badge badge-type="brand" content="number" :count="1" size="s">
  <!-- contenu -->
</Badge>
<Badge badge-type="brand" content="number" :count="1" size="m">
  <!-- contenu -->
</Badge>
<Badge badge-type="brand" content="number" :count="1" size="l">
  <!-- contenu -->
</Badge>
<Badge badge-type="brand" content="icon" icon="notification" size="xs">
  <!-- contenu -->
</Badge>
<Badge badge-type="brand" content="icon" icon="notification" size="s">
  <!-- contenu -->
</Badge>
<Badge badge-type="brand" content="icon" icon="notification" size="m">
  <!-- contenu -->
</Badge>
<Badge badge-type="brand" content="icon" icon="notification" size="l">
  <!-- contenu -->
</Badge>
<Badge badge-type="brand" content="empty" size="xs">
  <!-- contenu -->
</Badge>
<Badge badge-type="brand" content="empty" size="s">
  <!-- contenu -->
</Badge>
<Badge badge-type="brand" content="empty" size="m">
  <!-- contenu -->
</Badge>
<Badge badge-type="brand" content="empty" size="l">
  <!-- contenu -->
</Badge>
```

### Signe plus

Le signe `+` peut être affiché avant le nombre avec `withPlusSign`.

```vue-html
<Badge content="number" :count="5" with-plus-sign />
```

### Variantes

```vue-html
<Link label="Lien" href="#" />
<Link label="Lien discret" href="#" subtle />
<Link label="Lien externe" href="https://example.com" external-link />
```

### Sur fond sombre

```vue-html
<div style="background-color: black; padding: 16px">
  <Link label="Lien inversé" href="#" reverse subtle />
</div>
```

### Libellé tronqué

Un `max-width` sur le lien tronque son libellé.

```vue-html
<Link label="Un libellé très long" href="#" style="max-width: 120px" />
```

### Avec un routeur

Par défaut, `Link` affiche un élément `<a>` natif, qui recharge la page. Fournissez le composant de lien du routeur une fois, à la racine de l'application :

```vue
<script setup lang="ts">
import { Link, NavigationProvider } from "@design-system-rte/vue";
import { RouterLink } from "vue-router";
</script>

<template>
  <NavigationProvider :link-component="RouterLink">
    <Link label="Accueil" href="/home" />
  </NavigationProvider>
</template>
```

Il peut aussi être donné à un seul lien :

```vue-html
<Link label="Accueil" href="/home" :custom-link-component="RouterLink" />
```

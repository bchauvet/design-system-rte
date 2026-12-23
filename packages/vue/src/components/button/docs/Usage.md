## Défaut

```vue-html
<Button label="Button" @click="onClick" />
```

## Tailles

```vue-html
<div style="display: flex; gap: 8px">
  <Button label="Small" size="s" />
  <Button label="Medium" size="m" />
  <Button label="Large" size="l" />
</div>
```

Les hauteurs vérifiées sont de `24 px`, `32 px` et `40 px` pour les tailles `s`, `m` et `l`.

## Apparence et hiérarchie

Le style du bouton se définit avec `appearance`, `hierarchy`, et le cas échéant `isCritical`. Sans prop de style, le rendu correspond à `brand` / `primary`.

```vue-html
<div style="display: flex; gap: 8px; flex-wrap: wrap">
  <Button label="Primary" appearance="brand" hierarchy="primary" />
  <Button label="Secondary" appearance="brand" hierarchy="secondary" />
  <Button label="Text" appearance="brand" hierarchy="text" />
  <Button label="Transparent" appearance="brand" hierarchy="transparent" />
  <Button label="Danger" appearance="brand" hierarchy="primary" is-critical />
  <Button label="Neutral" appearance="neutral" hierarchy="text" />
</div>
```

## Reverse (`isReversed`)

Dans Figma, **Reverse** correspond aux boutons **brand** posés sur une **surface inverse** (fond sombre), avec le booléen `isReversed` et une hiérarchie — la spec documente notamment **transparent** pour les tailles S, M et L.

`isReversed` n’est pas un substitut à une hiérarchie `primary` sur fond clair : le conteneur doit fournir le fond inverse, et le bouton utilise les tokens inverse.

```vue-html
<div style="background: var(--background-inverse, #201f1f); padding: 16px; border-radius: 8px">
  <Button label="Reverse" appearance="brand" hierarchy="transparent" is-reversed />
</div>
```

## Icône

Une icone peut être ajoutée à gauche ou à droite du label du bouton et son apparence peut être définie sur `filled` ou `outlined`.

```vue-html
<Button label="Button with Icon" icon="add-circle" icon-position="left" icon-appearance="filled" />
<Button label="Button with Icon" icon="add-circle" icon-position="right" icon-appearance="outlined" />
```

`icon` doit correspondre à une clé d'icône valide. `iconAppearance` concerne les icônes togglables.

## Badge

```vue-html
<Button label="Button" badge-content="number" :badge-count="5" badge-type="brand" badge-icon="notification" />
<Button label="Button" badge-content="icon" badge-icon="notification" />
```

Un badge numérique est affiché uniquement avec un nombre positif. Un badge d'icône est affiché lorsque `badgeContent` vaut `"icon"` et qu'une icône est fournie.

## Accès à l'élément

`element` donne accès au bouton natif, par exemple pour lui donner le focus.

```vue
<script setup lang="ts">
import { Button } from "@design-system-rte/vue";
import { onMounted, useTemplateRef } from "vue";

const button = useTemplateRef("button");
onMounted(() => button.value?.element?.focus());
</script>

<template>
  <Button ref="button" label="Button" />
</template>
```

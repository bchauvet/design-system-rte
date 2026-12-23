### Sélection multiple

```vue-html
<IconButtonGroup
  v-model:selected-ids="devices"
  selection-mode="multiple"
  aria-label="Périphériques"
  :icon-buttons="[
    { name: 'mic', label: 'Micro' },
    { name: 'video-camera', label: 'Caméra' },
  ]"
/>
```

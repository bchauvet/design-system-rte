### Chip à sélection unique

```vue-html
<div role="radiogroup" aria-label="Options">
  <Chip
    v-for="option in options"
    :key="option"
    :label="option"
    type="single"
    :selected="option === selectedOption"
    @click="selectedOption = option"
  />
</div>
```

### Chip à sélection multiple

```vue-html
<Chip label="Option 1" type="multi" :selected="isSelected" @click="isSelected = !isSelected" />
```

### Chip Input

`type="input"` affiche un bouton de suppression.

```vue-html
<div role="listbox" aria-label="Valeurs">
  <Chip v-for="value in values" :key="value" :label="value" type="input" @close="removeValue(value)" />
</div>
```

### État désactivé

```vue-html
<Chip label="Label" disabled />
```

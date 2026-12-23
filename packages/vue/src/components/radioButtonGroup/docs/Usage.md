### Disposition verticale

```vue-html
<RadioButtonGroup v-model:selected-value="delivery" group-name="delivery" :items="items" direction="vertical" />
```

### Erreur

```vue-html
<RadioButtonGroup
  v-model:selected-value="delivery"
  group-name="delivery"
  :items="items"
  is-error
  error-text="Choisissez une livraison."
/>
```

### Choix lié

```vue-html
<RadioButton
  v-for="option in options"
  :key="option"
  group-name="options"
  :label-text="option"
  :value="option"
  :is-checked="option === selectedOption"
  @change="selectedOption = option"
/>
```

Pour un groupe complet avec un titre et un message d'erreur, utilisez `RadioButtonGroup`.

### Description et erreur

```vue-html
<RadioButton label-text="Express" group-name="delivery" value="express" is-error error-text="Indisponible" />
```

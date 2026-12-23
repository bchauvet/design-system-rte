### Décimales

```vue-html
<NumberInput v-model:value="power" label="Puissance" :decimal-precision="2" :step="0.5" />
```

### Boutons de chaque côté

```vue-html
<NumberInput v-model:value="power" label="Puissance" increment-position="sides" />
```

### Clavier et molette

Les flèches haut et bas, et la molette lorsque le champ a le focus, modifient la valeur de `step`. Entrée valide la saisie.

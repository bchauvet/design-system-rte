### Choix multiple

```vue-html
<Select v-model:value="sources" label="Filières" :options="options" multiple />
```

### Erreur

```vue-html
<Select v-model:value="source" label="Filière" :options="options" is-error error-message="Choisissez une filière." />
```

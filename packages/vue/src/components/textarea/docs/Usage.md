### Compteur

```vue-html
<Textarea v-model:value="comment" label="Commentaire" :max-length="200" show-counter />
```

### Erreur

```vue-html
<Textarea v-model:value="comment" label="Commentaire" aria-invalid="true" error-message="Ce champ est obligatoire." />
```

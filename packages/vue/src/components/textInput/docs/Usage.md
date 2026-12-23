### Bouton pour effacer

```vue-html
<TextInput v-model:value="name" label="Nom" right-icon-action="clean" />
```

### Mot de passe

`visibilityOn` masque le texte au départ, `visibilityOff` l'affiche.

```vue-html
<TextInput v-model:value="password" label="Mot de passe" right-icon-action="visibilityOn" />
```

### Erreur

```vue-html
<TextInput v-model:value="name" label="Nom" error error-message="Ce champ est obligatoire." />
```

### Compteur

```vue-html
<TextInput v-model:value="name" label="Nom" :max-length="50" show-counter />
```

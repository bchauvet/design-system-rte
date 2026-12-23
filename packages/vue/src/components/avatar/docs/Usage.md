### Image, icône, initiales

```vue-html
<Avatar layout="image" :img-src="userImage" alt="Avatar de Jane Doe" />
<Avatar layout="icon" type="user" />
<Avatar layout="icon" type="entity" />
<Avatar layout="initials" initials="MB" />
```

Les initiales contiennent un ou deux caractères maximum.

### Taille

```vue-html
<Avatar :size="64" layout="initials" initials="MB" />
```

### Type de couleur

```vue-html
<Avatar layout="icon" color-type="neutral" />
<Avatar layout="icon" color-type="brand" />
<Avatar layout="icon" color-type="decorative" decorative-color="violet" />
```

### Statut

```vue-html
<Avatar :size="64" layout="initials" initials="MB" status="available" />
```

### Avatar interactif

```vue-html
<Avatar layout="initials" initials="MB" aria-label="Ouvrir le profil" @click="openProfile" />
```

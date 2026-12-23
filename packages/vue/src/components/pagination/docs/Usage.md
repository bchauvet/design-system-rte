### Apparence

```vue-html
<Pagination v-model:active-page="activePage" :total-pages="10" appearance="brand" />
```

### Sans ellipse

Jusqu'à sept pages, tous les numéros sont affichés.

```vue-html
<Pagination v-model:active-page="activePage" :total-pages="7" />
```

### Contrôles de navigation masqués

```vue-html
<Pagination
  v-model:active-page="activePage"
  :total-pages="10"
  :has-go-to-first="false"
  :has-go-to-prev="false"
  :has-go-to-next="false"
  :has-go-to-last="false"
/>
```

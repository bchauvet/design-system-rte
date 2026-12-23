### Recherche

```vue-html
<Header v-model:search-value="query" application-name="Mon application" @search="search" />
```

### Avec un routeur

```vue-html
<NavigationProvider :link-component="RouterLink">
  <Header application-name="Mon application" :navigation-items="items" />
</NavigationProvider>
```

### À côté du contenu

```vue-html
<Drawer id="filters" v-model:is-open="isOpen" title="Filtres" position="responsive" is-collapsible :show-footer="false" width="320px">
  <main>Contenu de la page</main>
  <template #content>Filtres</template>
</Drawer>
```

### En-tête et pied personnalisés

```vue-html
<Drawer id="details" v-model:is-open="isOpen" aria-label="Détails">
  <template #header>...</template>
  <template #content>...</template>
  <template #footer>...</template>
</Drawer>
```

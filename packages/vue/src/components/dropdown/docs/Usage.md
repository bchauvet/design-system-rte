### Sous-menu

```vue-html
<DropdownItem label="Exporter">
  <DropdownItem label="PDF" @click="exportPdf" />
  <DropdownItem label="CSV" @click="exportCsv" />
</DropdownItem>
```

### Sélection multiple

```vue-html
<Dropdown v-model:is-open="isOpen" :auto-close="false">
  <template #trigger><Button label="Filières" @click="isOpen = true" /></template>
  <DropdownItem
    v-for="source in sources"
    :key="source"
    :label="source"
    has-checkbox
    :is-selected="selected.includes(source)"
    @click="toggle(source)"
  />
</Dropdown>
```

### Contenu libre

```vue-html
<Dropdown v-model:is-open="isOpen" :is-list="false">
  <template #trigger><Button label="Aide" @click="isOpen = true" /></template>
  <p>Contenu libre</p>
</Dropdown>
```

### Contenu personnalisé

```vue-html
<Modal v-model:is-open="isOpen" title="Motif du refus">
  <Textarea v-model:value="reason" label="Motif" />
  <template #primaryButton><Button label="Envoyer" @click="send" /></template>
</Modal>
```

### Fermeture

La croix, Échap et le clic sur le fond demandent la fermeture. Le parent peut la refuser :

```vue-html
<Modal :is-open="isOpen" title="Modifications" @close="hasChanges ? askConfirmation() : (isOpen = false)" />
```

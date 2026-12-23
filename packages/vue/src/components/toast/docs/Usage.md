`ToastQueueProvider` se place une fois, autour de l'application. Les toasts sont affichés un par un, par ordre de priorité, et annoncés aux lecteurs d'écran.

### Action

```vue-html
<Toast v-model:is-open="isOpen" message="Document supprimé" action-button-label="Annuler" @action-button-click="restore" />
```

### Icône du type neutral

```vue-html
<Toast v-model:is-open="isOpen" message="Paramètres modifiés" icon-name="settings" />
```

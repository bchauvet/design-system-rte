### Cases à cocher

Cocher un élément coche ses enfants, et un élément dont tous les enfants sont cochés l'est aussi.

```vue-html
<Treeview v-model:checked-ids="checkedIds" :items="items" has-checkbox />
```

### Clavier

Haut et Bas passent d'une ligne à l'autre. Gauche et Droite passent d'une partie de la ligne à l'autre : case à cocher, chevron, libellé, action.

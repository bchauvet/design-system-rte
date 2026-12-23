### Sans les secondes

```vue-html
<TimePicker v-model:value="time" label="Heure" :display-seconds="false" />
```

### Par quart d'heure

```vue-html
<TimePicker v-model:value="time" label="Heure" :minute-increment="15" />
```

### Clavier

Gauche et Droite passent d'un nombre à l'autre, Haut et Bas le modifient, Retour arrière l'efface.

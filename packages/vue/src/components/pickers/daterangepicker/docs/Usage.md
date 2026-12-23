### Avec confirmation

La période change dès le premier choix. Annuler, Échap ou un clic à l'extérieur rétablit celle affichée à l'ouverture.

```vue-html
<DateRangePicker v-model:value="period" label="Période" has-action />
```

### Dates disponibles

```vue-html
<DateRangePicker v-model:value="period" label="Période" :min-date="minDate" :max-date="maxDate" />
```

### Clavier

Les touches sont les mêmes que pour `DatePicker`.

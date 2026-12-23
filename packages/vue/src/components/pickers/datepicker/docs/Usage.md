### Dates disponibles

```vue
<script setup lang="ts">
import { DatePicker } from "@design-system-rte/vue";
import { ref } from "vue";

const date = ref<Date | null>(null);
const today = new Date();
</script>

<template>
  <DatePicker v-model:value="date" label="Livraison" :min-date="today" />
</template>
```

### Choix immédiat

```vue-html
<DatePicker v-model:value="date" label="Date" :has-actions="false" has-today-button />
```

### Erreur

```vue-html
<DatePicker v-model:value="date" label="Date" is-error error-message="Choisissez une date." />
```

### Clavier

- **Dans le champ** : Gauche et Droite passent d'un nombre à l'autre, Haut et Bas le modifient, Retour arrière l'efface. Après le dernier chiffre, la saisie passe au nombre suivant.
- **Dans le calendrier** : les flèches changent de jour, de mois ou d'année, et Échap annule.

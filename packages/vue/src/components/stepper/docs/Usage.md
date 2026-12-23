Placez le stepper dans un conteneur dont la largeur (horizontal) ou la hauteur (vertical) est définie.

### Orientation verticale

```vue-html
<div style="height: 300px">
  <Stepper :steps="steps" :active-step-id="activeStepId" orientation="vertical" />
</div>
```

### Étapes cliquables

```ts
const activeStepId = ref("3");
const clickableSteps = steps.map((step) => ({
  ...step,
  clickableCompleteStep: true,
  onClick: () => (activeStepId.value = step.id),
}));
```

### Card cliquable

Écoutez `click` lorsque l'ensemble de la card doit agir comme une cible unique. Donnez-lui un nom accessible par son contenu textuel, `aria-label` ou `aria-labelledby`. Sans nom, la card ne s'affiche pas et une erreur est signalée dans la console.

```vue-html
<Card @click="openDetails">
  <div style="padding: 16px">Voir le détail</div>
</Card>
```

### Types

```vue-html
<Card card-type="default">...</Card>
<Card card-type="outlined">...</Card>
```

### Largeur

```vue-html
<Card width="240px">...</Card>
```

### Card cliquable avec un bouton

Un clic sur un élément interactif de la card remonte à la card. Arrêtez sa propagation avec `.stop`.

```vue-html
<Card @click="openDetails">
  <div style="padding: 16px">
    <p>Contenu de la card</p>
    <Button label="Action" @click.stop="runAction" />
  </div>
</Card>
```

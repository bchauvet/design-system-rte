## Props

| Nom          | Type                   | Valeur par défaut | Description                               |
| ------------ | ---------------------- | ----------------- | ----------------------------------------- |
| steps        | Step[]                 | -                 | Liste ordonnée de 2 à 7 étapes.           |
| activeStepId | string \| null         | -                 | Identifiant de l'étape active, ou `null`. |
| orientation  | horizontal \| vertical | "horizontal"      | Direction du stepper.                     |

### Step

| Nom                   | Type                                | Valeur par défaut | Description                                            |
| --------------------- | ----------------------------------- | ----------------- | ------------------------------------------------------ |
| id                    | string                              | -                 | Identifiant unique de l'étape.                         |
| name                  | string                              | -                 | Libellé de l'étape.                                    |
| completionState       | unvisited \| incomplete \| complete | -                 | État de l'étape.                                       |
| clickableCompleteStep | boolean                             | false             | Laisse une étape complétée cliquable.                  |
| onClick               | () => void                          | -                 | Appelé au clic. Sans lui, l'étape n'est pas cliquable. |

Les autres attributs sont transmis à l'élément `<nav>`.

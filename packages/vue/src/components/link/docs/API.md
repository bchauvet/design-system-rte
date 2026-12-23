## Props

| Nom                 | Type      | Valeur par défaut | Description                                                                                 |
| ------------------- | --------- | ----------------- | ------------------------------------------------------------------------------------------- |
| label               | string    | -                 | Texte visible du lien.                                                                      |
| href                | string    | -                 | Adresse du lien.                                                                            |
| subtle              | boolean   | false             | Affiche le lien avec un style discret.                                                      |
| externalLink        | boolean   | false             | Ouvre le lien dans un nouvel onglet, affiche une icône et l'annonce aux lecteurs d'écran.   |
| reverse             | boolean   | false             | Couleurs inversées, pour les fonds sombres.                                                 |
| customLinkComponent | Component | -                 | Composant de lien du routeur, pour ce lien seulement. Prioritaire sur `NavigationProvider`. |
| ariaLabel           | string    | -                 | Nom accessible, lorsqu'il diffère du texte visible.                                         |

Les autres attributs sont transmis à l'élément rendu.

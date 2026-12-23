## Différences avec React

- Le composant de lien du routeur reçoit l'adresse dans sa prop `to` seulement, sans `href`.
- Une adresse externe (`https://…`, `mailto:…`, `//…`) utilise toujours un élément `<a>` natif : un routeur la prendrait pour un chemin interne.

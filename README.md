# Text Reader

Le kata du text reader est un kata de refactorisation de code orienté-objet.

## Que fait le programme

Le programme est simple : il récupère un texte et affiche ce texte. Mais il y a plusieurs
options.

- Le fichier peut-être lu depuis le système de fichier ou bien depuis Github
- On peut configurer quelles lignes afficher
- On peut supprimer ou nom l'indentation au début de chaque ligne
- Et on peut afficher le texte au format textuel ou bien JSON pour qu'il soit utilisable par d'autres machines

Tout le code se situe dans `src/index.ts`.

## Consigne

Refactoriser le code de telle sorte à ce qu'il ne soit plus procédural mais proprement 
orienté objet. 

Vous allez avoir besoin de trouver les abstractions afin de créer les bons rôles.

Bonus : essayez d'abord d'écrire des tests pour refactoriser en toute sécurité.
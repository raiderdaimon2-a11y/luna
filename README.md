# Luna

Assistante IA personnelle : discussion, code, images, vidéos.

## Fichiers

- `index.html` : l'application (chat, menu latéral, paramètres)
- `config.js` : adresses de tes services IA (à modifier)

## Mettre Luna en ligne sur GitHub

1. Crée un dépôt GitHub nommé `luna`.
2. Envoie les 3 fichiers à la racine du dépôt.
3. Dépôt → Settings → Pages → Branch `main`, dossier `/ (root)` → Save.
4. Luna est disponible sur `https://TON-PSEUDO.github.io/luna/`.

## Brancher l'IA

GitHub Pages n'héberge que des fichiers : les clés API ne doivent jamais être dans ce dépôt.
Mets-les dans un petit backend (Cloudflare Worker, Vercel, etc.) et indique son adresse dans `config.js`.

- `chatEndpoint` : reçoit `{messages, mode, model, style, lang}`, répond `{reply}`
- `videoEndpoint` : reçoit `{prompt}`, répond `{url}`
- Les images fonctionnent déjà sans clé (service Pollinations).

## Prochaine étape

Page de connexion (maquette déjà prête).

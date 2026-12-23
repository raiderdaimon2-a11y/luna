# Luna

Assistante IA personnelle : discussion, conseils, code et images.

## Fichiers

- `index.html` : l'application (mobile et ordinateur)
- `config.js` : adresse de ton serveur Luna
- `worker.js` : le serveur intermédiaire. Il va dans Cloudflare, **pas** sur GitHub.

## Qui fait quoi

- Code : Claude (Anthropic)
- Discussion, conseils, autres demandes : OpenAI
- Images : Gemini (Google)

Les clés restent uniquement dans Cloudflare (Secrets). Elles ne doivent jamais être dans ce dépôt.

## Mise en ligne sur GitHub

1. Dépôt GitHub public nommé `luna`.
2. Envoie `index.html`, `config.js` et `README.md` à la racine (Add file → Upload files → Commit changes).
3. Settings → Pages → Branch `main`, dossier `/ (root)` → Save.
4. Site : `https://TON-PSEUDO.github.io/luna/`

## Brancher l'IA

1. Crée les trois clés (Anthropic, OpenAI, Google AI Studio) et fixe une limite de dépense sur chacune.
2. Crée un Worker Cloudflare et colle le contenu de `worker.js`.
3. Ajoute les secrets `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `GEMINI_API_KEY`.
4. Ajoute la variable `ALLOWED_ORIGIN` = `https://TON-PSEUDO.github.io`.
5. Copie l'adresse du Worker dans Luna : Paramètres → API & Développeurs.

Les noms de modèles se changent sans toucher au code, avec les variables optionnelles
`ANTHROPIC_MODEL`, `OPENAI_MODEL` et `GEMINI_IMAGE_MODEL`.

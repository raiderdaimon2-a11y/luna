/* Configuration de Luna.
 *
 * apiBase : adresse de ton serveur Luna (le Worker Cloudflare), sans "/" à la fin.
 *   Exemple : "https://luna-serveur.ton-compte.workers.dev"
 *   Tu peux aussi la saisir dans Paramètres → API & Développeurs (le champ de l'appli passe en premier).
 *
 * Ne mets JAMAIS de clé secrète dans ce fichier : il est public sur GitHub Pages.
 * Les clés (Claude, OpenAI, Gemini) restent uniquement dans Cloudflare.
 */
window.LUNA_CONFIG = {
  apiBase: "",
  // Secours gratuit tant que le serveur n'est pas branché (service Pollinations, sans clé).
  imageUrl: (prompt, seed) =>
    "https://image.pollinations.ai/prompt/" + encodeURIComponent(prompt) +
    "?width=768&height=768&nologo=true&seed=" + seed,
};

/* Configuration de Luna — c'est le seul fichier à modifier pour brancher tes services IA.
 *
 * chatEndpoint : URL de ton backend de discussion / code (POST JSON).
 *   Reçoit  : { messages: [{role, content}], mode: "chat" | "code", model, style, lang }
 *   Répond  : soit { reply: "texte" } (Luna l'écrit progressivement),
 *             soit un flux en direct (text/event-stream) avec des lignes
 *             data: {"delta":"morceau de texte"}  (affichage au fil de l'eau).
 *   Les adresses peuvent aussi se saisir dans Paramètres → API & Développeurs.
 *
 * videoEndpoint : URL de ton backend de génération vidéo (POST JSON).
 *   Reçoit  : { prompt }
 *   Répond  : { url: "https://.../video.mp4" }
 *
 * Ne mets JAMAIS de clé API dans ce fichier : il est public sur GitHub Pages.
 * Les clés restent dans ton backend (Cloudflare Worker, Vercel, etc.).
 */
window.LUNA_CONFIG = {
  chatEndpoint: "",
  videoEndpoint: "",
  // Génération d'images gratuite, sans clé (service Pollinations). Remplaçable par ton propre service.
  imageUrl: (prompt, seed) =>
    "https://image.pollinations.ai/prompt/" + encodeURIComponent(prompt) +
    "?width=768&height=768&nologo=true&seed=" + seed,
};

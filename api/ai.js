
// ==========================================
// ANIMEVERSE — VÉRITABLE MOTEUR IA
// CLOUDFLARE WORKERS AI
// ==========================================

const MODEL = "@cf/zai-org/glm-4.7-flash";

const ALLOWED_TYPES = [
  "story",
  "character",
  "world",
  "episode"
];

export default {
  async fetch(request, env) {
    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    };

    if (request.method !== "POST") {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Utilise la méthode POST."
        }),
        {
          status: 405,
          headers: { ...headers, Allow: "POST" }
        }
      );
    }

    if (!env.AI) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Le service Workers AI n'est pas connecté."
        }),
        { status: 503, headers }
      );
    }

    try {
      const data = await request.json();

      const {
        title = "Mon projet AnimeVerse",
        genre = "Aventure",
        style = "Anime",
        universe = "",
        description = "",
        type = "story"
      } = data;

      if (
        typeof description !== "string" ||
        !description.trim()
      ) {
        return new Response(
          JSON.stringify({
            success: false,
            message: "Décris ton idée avant de lancer la génération."
          }),
          { status: 400, headers }
        );
      }

      if (description.length > 5000) {
        return new Response(
          JSON.stringify({
            success: false,
            message: "La description est trop longue."
          }),
          { status: 400, headers }
        );
      }

      if (!ALLOWED_TYPES.includes(type)) {
        return new Response(
          JSON.stringify({
            success: false,
            message: "Type de génération invalide."
          }),
          { status: 400, headers }
        );
      }

      const instructions = `
Tu es le moteur créatif d'AnimeVerse.

Tu aides à créer des œuvres d'animation originales.
Réponds toujours en français.

Type de création : ${type}
Titre : ${title}
Genre : ${genre}
Style : ${style}
Univers : ${universe || "À imaginer"}
Description : ${description}

Consignes :
- Crée un contenu original et cohérent.
- Respecte la demande de l'utilisateur.
- Donne des détails utiles et bien organisés.
- Pour une histoire, propose une intrigue structurée.
- Pour un personnage, présente son identité, son caractère,
  son histoire et ses capacités fictives.
- Pour un univers, décris les lieux, les règles et les sociétés.
- Pour un épisode, propose un titre, un résumé et les scènes.
- N'affirme pas avoir créé une image ou une vidéo.
- Évite de reproduire intégralement des œuvres existantes.
`;

      const aiResult = await env.AI.run(MODEL, {
        messages: [
          {
            role: "system",
            content: "Tu es un assistant spécialisé dans la création d'animes originaux."
          },
          {
            role: "user",
            content: instructions
          }
        ],
        max_tokens: 1800,
        temperature: 0.7
      });

      const generatedText =
        aiResult?.response ||
        aiResult?.choices?.[0]?.message?.content ||
        aiResult?.output_text ||
        "";

      if (
        typeof generatedText !== "string" ||
        !generatedText.trim()
      ) {
        throw new Error("Le modèle IA n'a renvoyé aucun texte.");
      }

      return new Response(
        JSON.stringify({
          success: true,
          generated: true,
          result: {
            title,
            type,
            content: generatedText,
            text: generatedText
          }
        }),
        { status: 200, headers }
      );

    } catch (error) {
      console.error("AnimeVerse AI:", error);

      return new Response(
        JSON.stringify({
          success: false,
          message: "La génération a échoué. Vérifie la configuration Workers AI."
        }),
        { status: 500, headers }
      );
    }
  }
};

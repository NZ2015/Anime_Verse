```javascript
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Méthode non autorisée."
    });
  }

  const apiUrl = process.env.AI_API_URL;
  const apiKey = process.env.AI_API_KEY;

  if (!apiUrl || !apiKey) {
    return res.status(503).json({
      success: false,
      message: "Le moteur IA n'est pas configuré."
    });
  }

  const {
    animeTitle,
    episodeNumber,
    episodeTitle,
    genre,
    story,
    characters,
    duration
  } = req.body || {};

  const prompt = `
Crée un épisode original d'anime.

Anime : ${animeTitle || "Non précisé"}
Numéro : ${episodeNumber || 1}
Titre : ${episodeTitle || "À inventer"}
Genre : ${genre || "Aventure"}
Histoire générale : ${story || "À inventer"}
Personnages : ${JSON.stringify(characters || [])}
Durée souhaitée : ${duration || "20 minutes"}

Fournis :
- Titre de l'épisode
- Résumé
- Introduction
- Scénario détaillé
- Dialogues originaux
- Description des scènes
- Moment important
- Fin de l'épisode
- Idée pour l'épisode suivant
`;

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": \`Bearer \${apiKey}\`
      },
      body: JSON.stringify({
        type: "episode",
        prompt
      })
    });

    if (!response.ok) {
      return res.status(502).json({
        success: false,
        message: "Le fournisseur IA a rencontré une erreur."
      });
    }

    const result = await response.json();

    return res.status(200).json({
      success: true,
      result
    });

  } catch {
    return res.status(500).json({
      success: false,
      message: "Erreur lors de la génération de l'épisode."
    });
  }
}
\`\`\`

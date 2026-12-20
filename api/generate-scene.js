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
    episodeTitle,
    sceneNumber,
    location,
    characters,
    action,
    atmosphere
  } = req.body || {};

  const prompt = `
Crée une scène originale pour un anime.

Anime : ${animeTitle || "Non précisé"}
Épisode : ${episodeTitle || "Non précisé"}
Numéro de scène : ${sceneNumber || 1}
Lieu : ${location || "À inventer"}
Personnages : ${JSON.stringify(characters || [])}
Action : ${action || "Imagine une action intéressante."}
Ambiance : ${atmosphere || "Dramatique"}

Fournis :
- Titre de la scène
- Description du décor
- Ambiance visuelle
- Actions des personnages
- Dialogues originaux
- Émotions exprimées
- Transition vers la scène suivante
`;

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": \`Bearer \${apiKey}\`
      },
      body: JSON.stringify({
        type: "scene",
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
      message: "Erreur lors de la génération de la scène."
    });
  }
}
```

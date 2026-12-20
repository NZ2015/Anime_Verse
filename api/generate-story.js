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

  const { title, genre, universe, characters, idea } = req.body || {};

  const prompt = `
Crée une histoire originale pour un anime.

Titre : ${title || "À inventer"}
Genre : ${genre || "Aventure"}
Univers : ${universe || "À inventer"}
Personnages : ${JSON.stringify(characters || [])}
Idée de départ : ${idea || "Imagine une histoire originale."}

Fournis :
- Un résumé général
- Le conflit principal
- Le début de l'histoire
- Le développement
- La conclusion
`;

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        type: "story",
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
      message: "Erreur lors de la génération de l'histoire."
    });
  }
}
```

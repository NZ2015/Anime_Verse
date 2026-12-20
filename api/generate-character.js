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
    name,
    role,
    genre,
    personality,
    description
  } = req.body || {};

  const prompt = `
Crée un personnage original pour un anime.

Anime : ${animeTitle || "Non précisé"}
Nom souhaité : ${name || "À inventer"}
Rôle : ${role || "Personnage principal"}
Genre : ${genre || "Aventure"}
Personnalité : ${personality || "À inventer"}
Description : ${description || "Imagine un personnage original."}

Présente :
- Nom complet
- Âge fictif
- Rôle dans l'histoire
- Personnalité
- Apparence
- Histoire personnelle
- Objectif
- Forces et faiblesses
`;

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        type: "character",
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
      message: "Erreur lors de la génération du personnage."
    });
  }
}
```

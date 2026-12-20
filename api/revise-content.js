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

  const { content, instruction, type } = req.body || {};

  if (
    typeof content !== "string" ||
    typeof instruction !== "string" ||
    !content.trim() ||
    !instruction.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Le contenu et les instructions sont obligatoires."
    });
  }

  const prompt = `
Tu es un assistant spécialisé dans la création d'animes.

Type de contenu : ${type || "anime"}

Contenu original :
${content}

Modifications demandées :
${instruction}

Réécris le contenu en respectant les consignes.
Conserve la cohérence des personnages et de l'univers.
Retourne uniquement le contenu amélioré.
`;

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": \`Bearer \${apiKey}\`
      },
      body: JSON.stringify({
        type: "revision",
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
      message: "Impossible de réviser le contenu."
    });
  }
}
```

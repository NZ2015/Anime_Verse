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
    genre,
    era,
    atmosphere,
    description
  } = req.body || {};

  const prompt = `
Imagine un univers original pour un anime.

Anime : ${animeTitle || "Non précisé"}
Nom de l'univers : ${name || "À inventer"}
Genre : ${genre || "Aventure"}
Époque : ${era || "À inventer"}
Ambiance : ${atmosphere || "À inventer"}
Description : ${description || "Imagine un monde original."}

Présente :
- Nom de l'univers
- Description générale
- Géographie et lieux importants
- Climat
- Époque et technologie
- Règles de cet univers
- Peuples et cultures
- Particularités extraordinaires
`;

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": \`Bearer \${apiKey}\`
      },
      body: JSON.stringify({
        type: "world",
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
      message: "Erreur lors de la création de l'univers."
    });
  }
}
\`\`\`

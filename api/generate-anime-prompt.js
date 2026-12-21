```javascript
export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Méthode non autorisée."
    });
  }

  const {
    title,
    genre,
    style,
    universe,
    theme,
    audience,
    description
  } = req.body || {};

  if (!description || typeof description !== "string") {
    return res.status(400).json({
      success: false,
      message: "Une description du projet est nécessaire."
    });
  }

  const prompt = `
Tu es un créateur professionnel d'animes originaux.

Crée un concept d'anime cohérent à partir des informations suivantes :

Titre : ${title || "À inventer"}
Genre : ${genre || "Aventure"}
Style graphique : ${style || "Anime moderne"}
Univers : ${universe || "À inventer"}
Thème : ${theme || "À déterminer"}
Public visé : ${audience || "Tout public"}
Description : ${description}

Prépare :
1. Le concept général de l'anime.
2. Le synopsis.
3. Les personnages principaux.
4. L'univers et ses règles.
5. Les grands arcs narratifs.
6. Le développement de la première saison.
7. Les possibilités de continuation.

Le résultat doit être original et cohérent.
`;

  return res.status(200).json({
    success: true,
    type: "anime_prompt",
    prompt
  });
}
```

```javascript
export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      message: "Méthode non autorisée."
    });
  }

  const aiConfigured = Boolean(
    process.env.AI_API_URL &&
    process.env.AI_API_KEY
  );

  return res.status(200).json({
    success: true,
    application: "AnimeVerse",
    status: "online",
    ai: {
      configured: aiConfigured,
      status: aiConfigured ? "configured" : "not_configured"
    },
    message: "L'API AnimeVerse fonctionne."
  });
}
```

```javascript
export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Méthode non autorisée."
    });
  }

  const { project } = req.body || {};

  if (!project || typeof project !== "object" || Array.isArray(project)) {
    return res.status(400).json({
      success: false,
      message: "Projet invalide."
    });
  }

  try {
    const exportData = {
      application: "AnimeVerse",
      version: "1.0.0",
      exportedAt: new Date().toISOString(),
      project
    };

    return res.status(200).json({
      success: true,
      filename: "animeverse-project.json",
      data: exportData
    });

  } catch {
    return res.status(500).json({
      success: false,
      message: "Impossible d'exporter le projet."
    });
  }
}
```

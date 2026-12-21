```javascript
export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Méthode non autorisée."
    });
  }

  const { backup } = req.body || {};

  if (!backup || typeof backup !== "object" || Array.isArray(backup)) {
    return res.status(400).json({
      success: false,
      message: "Fichier de sauvegarde invalide."
    });
  }

  if (
    backup.application !== "AnimeVerse" ||
    !backup.project ||
    typeof backup.project !== "object" ||
    Array.isArray(backup.project)
  ) {
    return res.status(400).json({
      success: false,
      message: "Cette sauvegarde n'est pas compatible avec AnimeVerse."
    });
  }

  return res.status(200).json({
    success: true,
    message: "Sauvegarde vérifiée.",
    project: backup.project
  });
}
```

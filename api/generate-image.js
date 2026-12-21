```javascript
export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Méthode non autorisée."
    });
  }

  const {
    type,
    name,
    description,
    style,
    atmosphere,
    colors
  } = req.body || {};

  const allowedTypes = [
    "character",
    "world",
    "scene",
    "cover"
  ];

  if (!allowedTypes.includes(type)) {
    return res.status(400).json({
      success: false,
      message: "Type d'illustration invalide."
    });
  }

  if (!description || typeof description !== "string") {
    return res.status(400).json({
      success: false,
      message: "Une description est nécessaire."
    });
  }

  const prompt = `
Create an original anime illustration.

Illustration type: ${type}
Name: ${name || "Original creation"}
Description: ${description}
Visual style: ${style || "High-quality modern anime"}
Atmosphere: ${atmosphere || "Cinematic"}
Color palette: ${colors || "Harmonious colors"}

Requirements:
- Original visual design.
- Consistent anatomy and proportions.
- Detailed environment.
- Professional anime art direction.
- Clear composition.
- No logos or watermarks.
`;

  return res.status(200).json({
    success: true,
    type: "image_prompt",
    prompt
  });
}
```

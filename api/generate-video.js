```javascript
export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Méthode non autorisée."
    });
  }

  const {
    animeTitle,
    sceneTitle,
    description,
    characters,
    environment,
    camera,
    duration,
    visualStyle
  } = req.body || {};

  if (!description || typeof description !== "string") {
    return res.status(400).json({
      success: false,
      message: "Une description de scène est nécessaire."
    });
  }

  const prompt = `
Create an original animated anime scene.

Anime: ${animeTitle || "Original anime"}
Scene: ${sceneTitle || "Untitled scene"}

Description:
${description}

Characters:
${JSON.stringify(characters || [])}

Environment:
${environment || "Detailed anime environment"}

Camera direction:
${camera || "Cinematic camera movement"}

Duration:
${duration || "10 seconds"}

Visual style:
${visualStyle || "High-quality 2D anime"}

Animation requirements:
- Smooth character animation.
- Consistent character appearance.
- Natural movement.
- Cinematic composition.
- Coherent lighting.
- Original visual elements.
- No logos or watermarks.
`;

  return res.status(200).json({
    success: true,
    type: "video_prompt",
    prompt
  });
}
```

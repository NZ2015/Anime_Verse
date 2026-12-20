```javascript
/* =========================================
   ANIMEVERSE - CONTENT GENERATOR
   Gestion des générations IA
========================================= */

import { buildPrompt } from "./prompts.js";

const API_URL = process.env.ANIMEVERSE_AI_ENDPOINT ||
    "/api/generate-anime";

export async function generateContent(type, options = {}) {

    const validTypes = [
        "story",
        "character",
        "world",
        "episode"
    ];

    if (!validTypes.includes(type)) {
        throw new Error("Type de génération invalide.");
    }

    if (!options.description || !options.description.trim()) {
        throw new Error("Veuillez décrire votre idée.");
    }

    const prompt = buildPrompt(type, options);

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                type,
                title: options.title || "",
                genre: options.genre || "Aventure",
                style: options.style || "Anime",
                universe: options.universe || "",
                description: options.description,
                prompt
            })
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(
                data.message || "Impossible de générer le contenu."
            );
        }

        return data.result;

    } catch (error) {
        console.error("Erreur du générateur AnimeVerse :", error);
        throw error;
    }
}

export const AnimeGenerator = {

    generateStory(options) {
        return generateContent("story", options);
    },

    generateCharacter(options) {
        return generateContent("character", options);
    },

    generateWorld(options) {
        return generateContent("world", options);
    },

    generateEpisode(options) {
        return generateContent("episode", options);
    }
};

export default AnimeGenerator;
```

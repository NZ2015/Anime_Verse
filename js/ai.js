```javascript
/* =========================================
   ANIMEVERSE - AI ENGINE
   Communication avec le moteur IA
========================================= */

(function () {
    "use strict";

    const API_URL = "/api/generate-anime";

    const AnimeAI = {

        // Envoyer une demande au moteur IA
        async generate(options = {}) {
            const {
                title = "",
                genre = "Aventure",
                style = "Anime",
                universe = "",
                description = "",
                type = "story"
            } = options;

            if (!description.trim()) {
                throw new Error(
                    "Décris ton idée avant de lancer la génération."
                );
            }

            try {
                const response = await fetch(API_URL, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        title,
                        genre,
                        style,
                        universe,
                        description,
                        type
                    })
                });

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message || "La génération a échoué."
                    );
                }

                return data.result;

            } catch (error) {
                console.error("Erreur AnimeVerse AI :", error);
                throw error;
            }
        },

        // Générer une histoire
        generateStory(options = {}) {
            return this.generate({
                ...options,
                type: "story"
            });
        },

        // Générer un personnage
        generateCharacter(options = {}) {
            return this.generate({
                ...options,
                type: "character"
            });
        },

        // Générer un univers
        generateWorld(options = {}) {
            return this.generate({
                ...options,
                type: "world"
            });
        },

        // Générer un épisode
        generateEpisode(options = {}) {
            return this.generate({
                ...options,
                type: "episode"
            });
        }
    };

    window.AnimeAI = AnimeAI;

})();
```

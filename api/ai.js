
/* =========================================
   ANIMEVERSE - AI ENGINE
   Communication avec le moteur IA
========================================= */

(function () {
    "use strict";

    const API_URL = "/api/ai";

    const AnimeAI = {

        async generate(options = {}) {
            const {
                title = "",
                genre = "Aventure",
                style = "Anime",
                universe = "",
                description = "",
                type = "story"
            } = options;

            if (
                typeof description !== "string" ||
                !description.trim()
            ) {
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

        generateStory(options = {}) {
            return this.generate({ ...options, type: "story" });
        },

        generateCharacter(options = {}) {
            return this.generate({ ...options, type: "character" });
        },

        generateWorld(options = {}) {
            return this.generate({ ...options, type: "world" });
        },

        generateEpisode(options = {}) {
            return this.generate({ ...options, type: "episode" });
        }
    };

    window.AnimeAI = AnimeAI;

})();
```


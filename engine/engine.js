```javascript
/* =========================================
   ANIMEVERSE - MAIN AI ENGINE
   Moteur central de création d'anime
========================================= */

import AnimeGenerator from "./generator.js";
import { AnimeMemory } from "./memory.js";
import { CharacterEngine } from "./characters.js";
import { WorldEngine } from "./worlds.js";
import { EpisodeEngine } from "./episodes.js";

export const AnimeVerseEngine = {

    // Générer une histoire
    async createStory(options = {}) {
        return AnimeGenerator.generateStory(options);
    },

    // Créer un personnage
    async createCharacter(projectId, options = {}) {
        return CharacterEngine.generate(projectId, options);
    },

    // Créer un univers
    async createWorld(projectId, options = {}) {
        return WorldEngine.generate(projectId, options);
    },

    // Créer un épisode
    async createEpisode(projectId, options = {}) {
        return EpisodeEngine.generate(projectId, options);
    },

    // Récupérer la mémoire d'un projet
    getProjectMemory(projectId) {
        return AnimeMemory.recall(projectId);
    },

    // Générer un ensemble de contenus
    async createAnime(projectId, options = {}) {
        if (!projectId) {
            throw new Error("Identifiant du projet manquant.");
        }

        const story = await this.createStory(options);

        return {
            projectId,
            story,
            createdAt: new Date().toISOString()
        };
    }
};

// Rendre le moteur accessible aux modules qui l'importent
export default AnimeVerseEngine;
```

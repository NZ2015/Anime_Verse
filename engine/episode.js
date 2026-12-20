```javascript
/* =========================================
   ANIMEVERSE - EPISODE ENGINE
   Génération et gestion des épisodes
========================================= */

import { generateContent } from "./generator.js";
import { AnimeMemory } from "./memory.js";

const STORAGE_KEY = "animeverse_episodes";

function getEpisodes() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
        console.error("Erreur de lecture des épisodes :", error);
        return [];
    }
}

function saveEpisodes(episodes) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(episodes));
}

export const EpisodeEngine = {

    // Générer un épisode avec l'IA
    async generate(projectId, options = {}) {
        if (!projectId) {
            throw new Error("Identifiant du projet manquant.");
        }

        const result = await generateContent("episode", options);

        const episodes = getEpisodes();

        const projectEpisodes = episodes.filter(episode =>
            episode.projectId === String(projectId)
        );

        const episode = {
            id: crypto.randomUUID(),
            projectId: String(projectId),
            number: options.number || projectEpisodes.length + 1,
            title: result.title || "Épisode sans titre",
            duration: result.duration || "20 minutes",
            summary: result.summary || "",
            introduction: result.introduction || "",
            scenes: result.scenes || [],
            dialogues: result.dialogues || [],
            ending: result.ending || "",
            videoUrl: "",
            createdAt: new Date().toISOString()
        };

        episodes.push(episode);
        saveEpisodes(episodes);

        AnimeMemory.remember(
            projectId,
            "episodes",
            episode
        );

        return episode;
    },

    // Récupérer les épisodes d'un projet
    getByProject(projectId) {
        return getEpisodes()
            .filter(episode =>
                episode.projectId === String(projectId)
            )
            .sort((a, b) => a.number - b.number);
    },

    // Récupérer un épisode précis
    getById(episodeId) {
        return getEpisodes().find(episode =>
            episode.id === episodeId
        ) || null;
    },

    // Modifier un épisode
    update(episodeId, changes = {}) {
        const episodes = getEpisodes();

        const index = episodes.findIndex(episode =>
            episode.id === episodeId
        );

        if (index === -1) {
            throw new Error("Épisode introuvable.");
        }

        episodes[index] = {
            ...episodes[index],
            ...changes,
            id: episodes[index].id,
            projectId: episodes[index].projectId,
            updatedAt: new Date().toISOString()
        };

        saveEpisodes(episodes);

        return episodes[index];
    },

    // Ajouter une vidéo à un épisode
    setVideo(episodeId, videoUrl) {
        if (!videoUrl) {
            throw new Error("Adresse vidéo manquante.");
        }

        return this.update(episodeId, {
            videoUrl
        });
    },

    // Supprimer un épisode
    delete(episodeId) {
        const episodes = getEpisodes();

        const updated = episodes.filter(episode =>
            episode.id !== episodeId
        );

        saveEpisodes(updated);

        return updated.length !== episodes.length;
    }
};

export default EpisodeEngine;
```

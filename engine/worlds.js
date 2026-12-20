```javascript
/* =========================================
   ANIMEVERSE - WORLD ENGINE
   Création et gestion des univers
========================================= */

import { generateContent } from "./generator.js";
import { AnimeMemory } from "./memory.js";

const STORAGE_KEY = "animeverse_worlds";

function getWorlds() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
        console.error("Erreur de lecture des univers :", error);
        return [];
    }
}

function saveWorlds(worlds) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(worlds));
}

export const WorldEngine = {

    // Générer un univers avec l'IA
    async generate(projectId, options = {}) {
        if (!projectId) {
            throw new Error("Identifiant du projet manquant.");
        }

        const result = await generateContent("world", options);

        const world = {
            id: crypto.randomUUID(),
            projectId: String(projectId),
            name: result.name || "Univers sans nom",
            type: result.type || "",
            era: result.era || "",
            climate: result.climate || "",
            geography: result.geography || "",
            civilizations: result.civilizations || "",
            locations: result.locations || [],
            description: result.description || "",
            rules: result.rules || "",
            createdAt: new Date().toISOString()
        };

        const worlds = getWorlds();
        worlds.push(world);
        saveWorlds(worlds);

        AnimeMemory.remember(
            projectId,
            "worlds",
            world
        );

        return world;
    },

    // Récupérer les univers d'un projet
    getByProject(projectId) {
        return getWorlds().filter(world =>
            world.projectId === String(projectId)
        );
    },

    // Modifier un univers
    update(worldId, changes = {}) {
        const worlds = getWorlds();

        const index = worlds.findIndex(world =>
            world.id === worldId
        );

        if (index === -1) {
            throw new Error("Univers introuvable.");
        }

        worlds[index] = {
            ...worlds[index],
            ...changes,
            id: worlds[index].id,
            projectId: worlds[index].projectId,
            updatedAt: new Date().toISOString()
        };

        saveWorlds(worlds);

        return worlds[index];
    },

    // Supprimer un univers
    delete(worldId) {
        const worlds = getWorlds();

        const updated = worlds.filter(world =>
            world.id !== worldId
        );

        saveWorlds(updated);

        return updated.length !== worlds.length;
    }
};

export default WorldEngine;
```

```javascript
/* =========================================
   ANIMEVERSE - CHARACTER ENGINE
   Gestion des personnages générés par l'IA
========================================= */

import { generateContent } from "./generator.js";
import { AnimeMemory } from "./memory.js";

const STORAGE_KEY = "animeverse_characters";

function getCharacters() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
        console.error("Erreur de lecture des personnages :", error);
        return [];
    }
}

function saveCharacters(characters) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(characters));
}

export const CharacterEngine = {

    // Générer un personnage avec l'IA
    async generate(projectId, options = {}) {
        if (!projectId) {
            throw new Error("Identifiant du projet manquant.");
        }

        const result = await generateContent("character", options);

        const character = {
            id: crypto.randomUUID(),
            projectId: String(projectId),
            name: result.name || "Personnage sans nom",
            role: result.role || "",
            age: result.age || "",
            personality: result.personality || "",
            appearance: result.appearance || "",
            background: result.background || "",
            abilities: result.abilities || "",
            createdAt: new Date().toISOString()
        };

        const characters = getCharacters();
        characters.push(character);
        saveCharacters(characters);

        AnimeMemory.remember(
            projectId,
            "characters",
            character
        );

        return character;
    },

    // Récupérer les personnages d'un projet
    getByProject(projectId) {
        return getCharacters().filter(character =>
            character.projectId === String(projectId)
        );
    },

    // Modifier un personnage
    update(characterId, changes = {}) {
        const characters = getCharacters();

        const index = characters.findIndex(character =>
            character.id === characterId
        );

        if (index === -1) {
            throw new Error("Personnage introuvable.");
        }

        characters[index] = {
            ...characters[index],
            ...changes,
            id: characters[index].id,
            projectId: characters[index].projectId,
            updatedAt: new Date().toISOString()
        };

        saveCharacters(characters);

        return characters[index];
    },

    // Supprimer un personnage
    delete(characterId) {
        const characters = getCharacters();
        const updated = characters.filter(character =>
            character.id !== characterId
        );

        saveCharacters(updated);

        return updated.length !== characters.length;
    }
};

export default CharacterEngine;
```

```javascript
/* =========================================
   ANIMEVERSE - MEMORY ENGINE
   Mémoire des projets et des créations
========================================= */

const STORAGE_KEY = "animeverse_ai_memory";

function readMemory() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (error) {
        console.error("Erreur de lecture de la mémoire :", error);
        return {};
    }
}

function saveMemory(memory) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memory));
}

export const AnimeMemory = {

    // Enregistrer une information pour un projet
    remember(projectId, category, content) {
        if (!projectId || !category || content === undefined) {
            throw new Error("Informations de mémoire incomplètes.");
        }

        const memory = readMemory();
        const id = String(projectId);

        if (!memory[id]) {
            memory[id] = {};
        }

        if (!memory[id][category]) {
            memory[id][category] = [];
        }

        memory[id][category].push({
            content,
            savedAt: new Date().toISOString()
        });

        saveMemory(memory);

        return true;
    },

    // Récupérer les informations d'un projet
    recall(projectId, category = null) {
        const memory = readMemory();
        const projectMemory = memory[String(projectId)] || {};

        if (category) {
            return projectMemory[category] || [];
        }

        return projectMemory;
    },

    // Supprimer une catégorie de mémoire
    forgetCategory(projectId, category) {
        const memory = readMemory();
        const id = String(projectId);

        if (!memory[id]) return false;

        delete memory[id][category];
        saveMemory(memory);

        return true;
    },

    // Effacer toute la mémoire d'un projet
    forgetProject(projectId) {
        const memory = readMemory();
        delete memory[String(projectId)];
        saveMemory(memory);

        return true;
    },

    // Effacer toute la mémoire locale
    clearAll() {
        localStorage.removeItem(STORAGE_KEY);
        return true;
    }
};

export default AnimeMemory;
```

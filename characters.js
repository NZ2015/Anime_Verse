```javascript
/* =========================================
   ANIMEVERSE - GESTION DES PERSONNAGES
   Fichier : js/characters.js
========================================= */

(function () {
  "use strict";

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

  const CharacterManager = {
    getAll() {
      return getCharacters();
    },

    getById(id) {
      return getCharacters().find(character => character.id === id) || null;
    },

    getByProject(projectId) {
      return getCharacters().filter(
        character => character.projectId === projectId
      );
    },

    create(data) {
      if (!data || !data.name || !data.projectId) {
        throw new Error("Le nom du personnage et son projet sont obligatoires.");
      }

      const characters = getCharacters();

      const character = {
        id: crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now().toString(),
        projectId: data.projectId,
        name: data.name.trim(),
        role: data.role || "Personnage secondaire",
        age: data.age || "",
        personality: data.personality || "",
        appearance: data.appearance || "",
        background: data.background || "",
        abilities: data.abilities || "",
        createdAt: new Date().toISOString()
      };

      characters.push(character);
      saveCharacters(characters);

      return character;
    },

    update(id, updates) {
      const characters = getCharacters();
      const index = characters.findIndex(character => character.id === id);

      if (index === -1) {
        throw new Error("Personnage introuvable.");
      }

      characters[index] = {
        ...characters[index],
        ...updates,
        id: characters[index].id,
        projectId: characters[index].projectId,
        updatedAt: new Date().toISOString()
      };

      saveCharacters(characters);

      return characters[index];
    },

    delete(id) {
      const characters = getCharacters();
      const filtered = characters.filter(character => character.id !== id);

      saveCharacters(filtered);

      return filtered.length !== characters.length;
    },

    deleteByProject(projectId) {
      const characters = getCharacters().filter(
        character => character.projectId !== projectId
      );

      saveCharacters(characters);
      return characters;
    }
  };

  window.CharacterManager = CharacterManager;
})();
```

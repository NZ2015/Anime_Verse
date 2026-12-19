:::writing{variant="document" id="73184"}
```javascript
"use strict";

/* =================================
   ANIMEVERSE - GESTION DES PERSONNAGES
================================= */

const CharacterManager = {
  storageKey: "animeverse_characters",

  getAll() {
    try {
      const data = JSON.parse(
        localStorage.getItem(this.storageKey) || "[]"
      );

      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  },

  saveAll(characters) {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(characters)
    );
  },

  create(data) {
    if (!data || !data.name || !data.name.trim()) {
      throw new Error("Le nom du personnage est obligatoire.");
    }

    const characters = this.getAll();

    const character = {
      id: crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString(),

      projectId: data.projectId || null,
      name: data.name.trim(),
      role: data.role || "Personnage secondaire",
      age: data.age || "",
      personality: data.personality || "",
      appearance: data.appearance || "",
      background: data.background || "",
      createdAt: new Date().toISOString()
    };

    characters.push(character);
    this.saveAll(characters);

    return character;
  },

  getById(id) {
    return this.getAll().find(
      character => character.id === id
    ) || null;
  },

  getByProject(projectId) {
    return this.getAll().filter(
      character => character.projectId === projectId
    );
  },

  update(id, changes) {
    const characters = this.getAll();

    const index = characters.findIndex(
      character => character.id === id
    );

    if (index === -1) {
      throw new Error("Personnage introuvable.");
    }

    characters[index] = {
      ...characters[index],
      ...changes,
      id: characters[index].id
    };

    this.saveAll(characters);

    return characters[index];
  },

  delete(id) {
    const characters = this.getAll();

    const updated = characters.filter(
      character => character.id !== id
    );

    if (updated.length === characters.length) {
      return false;
    }

    this.saveAll(updated);
    return true;
  },

  search(query) {
    const normalized = query.toLowerCase().trim();

    if (!normalized) {
      return this.getAll();
    }

    return this.getAll().filter(character =>
      character.name.toLowerCase().includes(normalized) ||
      character.role.toLowerCase().includes(normalized)
    );
  }
};

window.CharacterManager = CharacterManager;
```
:::

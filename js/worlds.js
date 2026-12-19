:::writing{variant="document" id="85216"}
```javascript
"use strict";

/* =================================
   ANIMEVERSE - GESTION DES UNIVERS
================================= */

const WorldManager = {
  storageKey: "animeverse_worlds",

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

  saveAll(worlds) {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(worlds)
    );
  },

  create(data) {
    if (!data || !data.name || !data.name.trim()) {
      throw new Error("Le nom de l'univers est obligatoire.");
    }

    const worlds = this.getAll();

    const world = {
      id: crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString(),

      projectId: data.projectId || null,
      name: data.name.trim(),
      type: data.type || "Fantastique",
      era: data.era || "",
      climate: data.climate || "",
      description: data.description || "",
      rules: data.rules || "",
      locations: Array.isArray(data.locations)
        ? data.locations
        : [],
      createdAt: new Date().toISOString()
    };

    worlds.push(world);
    this.saveAll(worlds);

    return world;
  },

  getById(id) {
    return this.getAll().find(
      world => world.id === id
    ) || null;
  },

  getByProject(projectId) {
    return this.getAll().filter(
      world => world.projectId === projectId
    );
  },

  update(id, changes) {
    const worlds = this.getAll();

    const index = worlds.findIndex(
      world => world.id === id
    );

    if (index === -1) {
      throw new Error("Univers introuvable.");
    }

    worlds[index] = {
      ...worlds[index],
      ...changes,
      id: worlds[index].id
    };

    this.saveAll(worlds);

    return worlds[index];
  },

  delete(id) {
    const worlds = this.getAll();

    const updated = worlds.filter(
      world => world.id !== id
    );

    if (updated.length === worlds.length) {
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

    return this.getAll().filter(world =>
      world.name.toLowerCase().includes(normalized) ||
      world.type.toLowerCase().includes(normalized)
    );
  }
};

window.WorldManager = WorldManager;
```
:::

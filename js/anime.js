```javascript
"use strict";

/* =================================
   ANIMEVERSE - GESTION DES ANIMES
================================= */

const AnimeManager = {
  storageKey: "animeverse_projects",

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

  saveAll(animes) {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(animes)
    );
  },

  create(data) {
    if (!data || !data.title || !data.title.trim()) {
      throw new Error("Le titre de l'anime est obligatoire.");
    }

    const animes = this.getAll();

    const anime = {
      id: crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString(),
      title: data.title.trim(),
      genre: data.genre || "Non défini",
      style: data.style || "Anime",
      story: data.story || "",
      universe: data.universe || "",
      episodes: Number(data.episodes) || 1,
      published: false,
      createdAt: new Date().toISOString()
    };

    animes.push(anime);
    this.saveAll(animes);

    return anime;
  },

  getById(id) {
    return this.getAll().find(anime => anime.id === id) || null;
  },

  update(id, changes) {
    const animes = this.getAll();
    const index = animes.findIndex(anime => anime.id === id);

    if (index === -1) {
      throw new Error("Anime introuvable.");
    }

    animes[index] = {
      ...animes[index],
      ...changes,
      id: animes[index].id
    };

    this.saveAll(animes);

    return animes[index];
  },

  delete(id) {
    const animes = this.getAll();
    const updated = animes.filter(anime => anime.id !== id);

    if (updated.length === animes.length) {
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

    return this.getAll().filter(anime =>
      anime.title.toLowerCase().includes(normalized) ||
      anime.genre.toLowerCase().includes(normalized)
    );
  },

  getPublished() {
    return this.getAll().filter(anime => anime.published === true);
  }
};

window.AnimeManager = AnimeManager;
```

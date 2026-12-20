```javascript
"use strict";

/* =================================
   ANIMEVERSE - GESTION DES ÉPISODES
================================= */

const EpisodeManager = {
  storageKey: "animeverse_episodes",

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

  saveAll(episodes) {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(episodes)
    );
  },

  create(data) {
    if (!data || !data.title || !data.title.trim()) {
      throw new Error("Le titre de l'épisode est obligatoire.");
    }

    const episodes = this.getAll();

    const episode = {
      id: crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString(),

      projectId: data.projectId || null,
      season: Number(data.season) || 1,
      number: Number(data.number) || 1,
      title: data.title.trim(),
      duration: Number(data.duration) || 24,
      summary: data.summary || "",
      scenario: data.scenario || "",
      videoUrl: data.videoUrl || "",
      thumbnail: data.thumbnail || "",
      status: "draft",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    episodes.push(episode);
    this.saveAll(episodes);

    return episode;
  },

  getById(id) {
    return this.getAll().find(
      episode => episode.id === id
    ) || null;
  },

  getByProject(projectId) {
    return this.getAll()
      .filter(episode => episode.projectId === projectId)
      .sort((a, b) => {
        if (a.season !== b.season) {
          return a.season - b.season;
        }

        return a.number - b.number;
      });
  },

  getBySeason(projectId, season) {
    return this.getByProject(projectId).filter(
      episode => episode.season === Number(season)
    );
  },

  update(id, changes) {
    const episodes = this.getAll();

    const index = episodes.findIndex(
      episode => episode.id === id
    );

    if (index === -1) {
      throw new Error("Épisode introuvable.");
    }

    episodes[index] = {
      ...episodes[index],
      ...changes,
      id: episodes[index].id,
      updatedAt: new Date().toISOString()
    };

    this.saveAll(episodes);

    return episodes[index];
  },

  delete(id) {
    const episodes = this.getAll();

    const updated = episodes.filter(
      episode => episode.id !== id
    );

    if (updated.length === episodes.length) {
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

    return this.getAll().filter(episode =>
      episode.title.toLowerCase().includes(normalized) ||
      episode.summary.toLowerCase().includes(normalized)
    );
  },

  publish(id, videoUrl) {
    if (!videoUrl || !videoUrl.trim()) {
      throw new Error("Une adresse vidéo est nécessaire.");
    }

    return this.update(id, {
      videoUrl: videoUrl.trim(),
      status: "published",
      publishedAt: new Date().toISOString()
    });
  }
};

window.EpisodeManager = EpisodeManager;
```

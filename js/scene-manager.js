```javascript
/* =========================================
   ANIMEVERSE - GESTIONNAIRE DE SCÈNES
   Fichier : js/scene-manager.js
========================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "animeverse_scenes";

  function getScenes() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
      console.error("Erreur de lecture des scènes :", error);
      return [];
    }
  }

  function saveScenes(scenes) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scenes));
  }

  const SceneManager = {
    getAll() {
      return getScenes();
    },

    getById(id) {
      return getScenes().find(scene => scene.id === id) || null;
    },

    getByEpisode(episodeId) {
      return getScenes()
        .filter(scene => scene.episodeId === episodeId)
        .sort((a, b) => a.order - b.order);
    },

    create(data) {
      if (!data || !data.episodeId || !data.title) {
        throw new Error("Un épisode et un titre sont obligatoires.");
      }

      const scenes = getScenes();

      const episodeScenes = scenes.filter(
        scene => scene.episodeId === data.episodeId
      );

      const scene = {
        id: crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now().toString(),
        episodeId: data.episodeId,
        title: data.title.trim(),
        description: data.description || "",
        location: data.location || "",
        duration: Math.max(1, Number(data.duration) || 1),
        order: episodeScenes.length + 1,
        createdAt: new Date().toISOString()
      };

      scenes.push(scene);
      saveScenes(scenes);

      return scene;
    },

    update(id, updates) {
      const scenes = getScenes();
      const index = scenes.findIndex(scene => scene.id === id);

      if (index === -1) {
        throw new Error("Scène introuvable.");
      }

      scenes[index] = {
        ...scenes[index],
        ...updates,
        id: scenes[index].id,
        episodeId: scenes[index].episodeId,
        order: scenes[index].order,
        updatedAt: new Date().toISOString()
      };

      saveScenes(scenes);

      return scenes[index];
    },

    delete(id) {
      const scenes = getScenes();
      const target = scenes.find(scene => scene.id === id);

      if (!target) return false;

      const updated = scenes
        .filter(scene => scene.id !== id)
        .map(scene => scene.episodeId === target.episodeId
          ? scene
          : scene
        );

      const remaining = updated
        .filter(scene => scene.episodeId === target.episodeId)
        .sort((a, b) => a.order - b.order);

      remaining.forEach((scene, index) => {
        scene.order = index + 1;
      });

      saveScenes(updated);
      return true;
    },

    deleteByEpisode(episodeId) {
      const updated = getScenes().filter(
        scene => scene.episodeId !== episodeId
      );

      saveScenes(updated);
      return updated;
    }
  };

  window.SceneManager = SceneManager;
})();
```

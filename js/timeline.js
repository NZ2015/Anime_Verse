```javascript
/* =========================================
   ANIMEVERSE - GESTION DE LA TIMELINE
   Fichier : js/timeline.js
========================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "animeverse_timelines";

  function getTimelines() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (error) {
      console.error("Erreur de lecture des timelines :", error);
      return {};
    }
  }

  function saveTimelines(timelines) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(timelines));
  }

  const TimelineManager = {
    getScenes(episodeId) {
      const timelines = getTimelines();
      return timelines[episodeId] || [];
    },

    addScene(episodeId, data) {
      if (!episodeId || !data || !data.title) {
        throw new Error("Un épisode et un titre de scène sont obligatoires.");
      }

      const timelines = getTimelines();

      if (!timelines[episodeId]) {
        timelines[episodeId] = [];
      }

      const scene = {
        id: crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now().toString(),
        title: data.title.trim(),
        description: data.description || "",
        location: data.location || "",
        duration: Number(data.duration) || 1,
        order: timelines[episodeId].length + 1,
        createdAt: new Date().toISOString()
      };

      timelines[episodeId].push(scene);
      saveTimelines(timelines);

      return scene;
    },

    updateScene(episodeId, sceneId, updates) {
      const timelines = getTimelines();
      const scenes = timelines[episodeId] || [];

      const index = scenes.findIndex(scene => scene.id === sceneId);

      if (index === -1) {
        throw new Error("Scène introuvable.");
      }

      scenes[index] = {
        ...scenes[index],
        ...updates,
        id: scenes[index].id,
        order: scenes[index].order,
        updatedAt: new Date().toISOString()
      };

      timelines[episodeId] = scenes;
      saveTimelines(timelines);

      return scenes[index];
    },

    deleteScene(episodeId, sceneId) {
      const timelines = getTimelines();

      if (!timelines[episodeId]) return false;

      const previousLength = timelines[episodeId].length;

      timelines[episodeId] = timelines[episodeId]
        .filter(scene => scene.id !== sceneId)
        .map((scene, index) => ({
          ...scene,
          order: index + 1
        }));

      saveTimelines(timelines);

      return timelines[episodeId].length !== previousLength;
    },

    moveScene(episodeId, sceneId, direction) {
      const timelines = getTimelines();
      const scenes = timelines[episodeId] || [];

      const index = scenes.findIndex(scene => scene.id === sceneId);

      if (index === -1) return false;

      const newIndex = direction === "up" ? index - 1 : index + 1;

      if (newIndex < 0 || newIndex >= scenes.length) {
        return false;
      }

      [scenes[index], scenes[newIndex]] = [
        scenes[newIndex],
        scenes[index]
      ];

      scenes.forEach((scene, position) => {
        scene.order = position + 1;
      });

      timelines[episodeId] = scenes;
      saveTimelines(timelines);

      return true;
    },

    deleteEpisode(episodeId) {
      const timelines = getTimelines();
      delete timelines[episodeId];
      saveTimelines(timelines);
    },

    getTotalDuration(episodeId) {
      return this.getScenes(episodeId).reduce(
        (total, scene) => total + scene.duration,
        0
      );
    }
  };

  window.TimelineManager = TimelineManager;
})();
```

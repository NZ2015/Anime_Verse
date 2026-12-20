:::writing{variant="document" id="61942"}
```javascript
/* =========================================
   ANIMEVERSE - SUIVI DU VISIONNAGE
   Fichier : js/progress.js
========================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "animeverse_progress";

  function getProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveProgress(progress) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }

  const ProgressManager = {
    getAll(userId) {
      return getProgress().filter(
        item => item.userId === userId
      );
    },

    getEpisode(userId, episodeId) {
      return getProgress().find(
        item =>
          item.userId === userId &&
          item.episodeId === episodeId
      ) || null;
    },

    update(userId, animeId, episodeId, currentTime, duration) {
      if (!userId || !animeId || !episodeId) {
        throw new Error("Les identifiants sont obligatoires.");
      }

      const progress = getProgress();

      const index = progress.findIndex(
        item =>
          item.userId === userId &&
          item.episodeId === episodeId
      );

      const safeDuration = Math.max(0, Number(duration) || 0);
      const safeTime = Math.min(
        safeDuration || Number.MAX_SAFE_INTEGER,
        Math.max(0, Number(currentTime) || 0)
      );

      const completed =
        safeDuration > 0 && safeTime >= safeDuration * 0.9;

      const item = {
        id: index >= 0
          ? progress[index].id
          : (
              crypto.randomUUID
                ? crypto.randomUUID()
                : Date.now().toString()
            ),
        userId,
        animeId,
        episodeId,
        currentTime: safeTime,
        duration: safeDuration,
        completed,
        updatedAt: new Date().toISOString()
      };

      if (index >= 0) {
        progress[index] = item;
      } else {
        progress.push(item);
      }

      saveProgress(progress);

      return item;
    },

    markCompleted(userId, animeId, episodeId, duration = 0) {
      return this.update(
        userId,
        animeId,
        episodeId,
        duration,
        duration
      );
    },

    getAnimeStatistics(userId, animeId) {
      const episodes = getProgress().filter(
        item =>
          item.userId === userId &&
          item.animeId === animeId
      );

      return {
        watched: episodes.length,
        completed: episodes.filter(item => item.completed).length,
        lastWatched: episodes.sort(
          (a, b) =>
            new Date(b.updatedAt) - new Date(a.updatedAt)
        )[0] || null
      };
    },

    remove(userId, episodeId) {
      const progress = getProgress();

      const updated = progress.filter(
        item =>
          item.userId !== userId ||
          item.episodeId !== episodeId
      );

      saveProgress(updated);

      return updated.length !== progress.length;
    }
  };

  window.ProgressManager = ProgressManager;
})();
```
:::

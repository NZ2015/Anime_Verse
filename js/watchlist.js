```javascript
/* =========================================
   ANIMEVERSE - LISTE À REGARDER
   Fichier : js/watchlist.js
========================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "animeverse_watchlist";

  function getWatchlist() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveWatchlist(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  const WatchlistManager = {
    getAll(userId) {
      return getWatchlist().filter(
        item => item.userId === userId
      );
    },

    add(userId, animeId) {
      if (!userId || !animeId) {
        throw new Error("Utilisateur et anime obligatoires.");
      }

      const items = getWatchlist();

      const exists = items.some(
        item =>
          item.userId === userId &&
          item.animeId === animeId
      );

      if (exists) {
        return false;
      }

      const item = {
        id: crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now().toString(),
        userId,
        animeId,
        addedAt: new Date().toISOString()
      };

      items.push(item);
      saveWatchlist(items);

      return item;
    },

    remove(userId, animeId) {
      const items = getWatchlist();

      const updated = items.filter(
        item =>
          item.userId !== userId ||
          item.animeId !== animeId
      );

      saveWatchlist(updated);

      return updated.length !== items.length;
    },

    contains(userId, animeId) {
      return getWatchlist().some(
        item =>
          item.userId === userId &&
          item.animeId === animeId
      );
    },

    clear(userId) {
      const updated = getWatchlist().filter(
        item => item.userId !== userId
      );

      saveWatchlist(updated);
      return true;
    }
  };

  window.WatchlistManager = WatchlistManager;
})();
```

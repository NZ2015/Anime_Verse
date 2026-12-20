```javascript
/* =========================================
   ANIMEVERSE - HISTORIQUE DES ACTIVITÉS
   Fichier : js/history.js
========================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "animeverse_history";
  const MAX_HISTORY = 200;

  function getHistory() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
      console.error("Erreur de lecture de l'historique :", error);
      return [];
    }
  }

  function saveHistory(history) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }

  const HistoryManager = {
    getAll() {
      return getHistory();
    },

    add(action, details = {}) {
      if (!action) {
        throw new Error("Le nom de l'activité est obligatoire.");
      }

      const history = getHistory();

      const entry = {
        id: crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now().toString(),
        action: String(action),
        details,
        date: new Date().toISOString()
      };

      history.unshift(entry);

      saveHistory(history.slice(0, MAX_HISTORY));

      return entry;
    },

    getRecent(limit = 10) {
      return getHistory().slice(0, Math.max(0, Number(limit) || 0));
    },

    search(query) {
      const term = String(query || "").toLowerCase().trim();

      if (!term) return getHistory();

      return getHistory().filter(entry =>
        entry.action.toLowerCase().includes(term) ||
        JSON.stringify(entry.details).toLowerCase().includes(term)
      );
    },

    delete(id) {
      const history = getHistory();
      const updated = history.filter(entry => entry.id !== id);

      saveHistory(updated);

      return updated.length !== history.length;
    },

    clear() {
      localStorage.removeItem(STORAGE_KEY);
      return true;
    }
  };

  window.HistoryManager = HistoryManager;
})();
```

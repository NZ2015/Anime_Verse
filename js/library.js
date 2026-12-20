```javascript
/* =========================================
   ANIMEVERSE - BIBLIOTHÈQUE
   Fichier : js/library.js
========================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "animeverse_projects";

  function getProjects() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
      console.error("Erreur de lecture :", error);
      return [];
    }
  }

  function saveProjects(projects) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }

  const LibraryManager = {
    getAll() {
      return getProjects();
    },

    getById(id) {
      return getProjects().find(project => project.id === id) || null;
    },

    search(query) {
      const term = String(query || "").trim().toLowerCase();

      if (!term) return getProjects();

      return getProjects().filter(project =>
        [
          project.title,
          project.genre,
          project.description,
          project.story
        ]
          .filter(Boolean)
          .some(value => String(value).toLowerCase().includes(term))
      );
    },

    getPublished() {
      return getProjects().filter(
        project => project.published === true
      );
    },

    getByGenre(genre) {
      if (!genre || genre === "all") return getProjects();

      return getProjects().filter(
        project => project.genre === genre
      );
    },

    delete(id) {
      const projects = getProjects();
      const updated = projects.filter(project => project.id !== id);

      saveProjects(updated);

      return updated.length !== projects.length;
    },

    getStatistics() {
      const projects = getProjects();

      return {
        total: projects.length,
        published: projects.filter(project => project.published === true).length,
        private: projects.filter(project => project.published !== true).length
      };
    }
  };

  window.LibraryManager = LibraryManager;
})();
```

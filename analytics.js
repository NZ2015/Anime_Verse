```javascript
/* =========================================
   ANIMEVERSE - STATISTIQUES
   Fichier : js/analytics.js
========================================= */

(function () {
  "use strict";

  function readStorage(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
      return [];
    }
  }

  const AnalyticsManager = {
    getOverview() {
      const projects = readStorage("animeverse_projects");
      const characters = readStorage("animeverse_characters");
      const worlds = readStorage("animeverse_worlds");
      const stories = readStorage("animeverse_stories");
      const episodes = readStorage("animeverse_episodes");

      return {
        totalProjects: projects.length,
        publishedProjects: projects.filter(
          project => project.published === true
        ).length,
        totalCharacters: characters.length,
        totalWorlds: worlds.length,
        totalStories: stories.length,
        totalEpisodes: episodes.length
      };
    },

    getProjectStatistics(projectId) {
      const projects = readStorage("animeverse_projects");
      const characters = readStorage("animeverse_characters");
      const worlds = readStorage("animeverse_worlds");
      const stories = readStorage("animeverse_stories");
      const episodes = readStorage("animeverse_episodes");

      const project = projects.find(
        item => item.id === projectId
      );

      if (!project) return null;

      return {
        title: project.title,
        published: project.published === true,
        characters: characters.filter(
          item => item.projectId === projectId
        ).length,
        worlds: worlds.filter(
          item => item.projectId === projectId
        ).length,
        stories: stories.filter(
          item => item.projectId === projectId
        ).length,
        episodes: episodes.filter(
          item => item.projectId === projectId
        ).length
      };
    },

    getRecentProjects(limit = 5) {
      return readStorage("animeverse_projects")
        .sort((a, b) =>
          new Date(b.updatedAt || b.createdAt || 0) -
          new Date(a.updatedAt || a.createdAt || 0)
        )
        .slice(0, Math.max(0, Number(limit) || 0));
    }
  };

  window.AnalyticsManager = AnalyticsManager;
})();
```

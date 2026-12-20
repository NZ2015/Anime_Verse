```javascript
/* =========================================
   ANIMEVERSE - RECOMMANDATIONS
   Fichier : js/recommendations.js
========================================= */

(function () {
  "use strict";

  function getProjects() {
    try {
      return JSON.parse(
        localStorage.getItem("animeverse_projects")
      ) || [];
    } catch {
      return [];
    }
  }

  const RecommendationManager = {
    getSimilar(projectId, limit = 5) {
      const projects = getProjects();

      const current = projects.find(
        project => project.id === projectId
      );

      if (!current) return [];

      return projects
        .filter(project =>
          project.id !== projectId &&
          project.published === true
        )
        .map(project => {
          let score = 0;

          if (
            project.genre &&
            project.genre === current.genre
          ) {
            score += 3;
          }

          if (
            project.style &&
            project.style === current.style
          ) {
            score += 2;
          }

          if (
            project.audience &&
            project.audience === current.audience
          ) {
            score += 1;
          }

          return { project, score };
        })
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, Math.max(0, Number(limit) || 0))
        .map(item => item.project);
    },

    getPopular(limit = 5) {
      return getProjects()
        .filter(project => project.published === true)
        .sort((a, b) =>
          (Number(b.views) || 0) - (Number(a.views) || 0)
        )
        .slice(0, Math.max(0, Number(limit) || 0));
    },

    getByGenre(genre, limit = 5) {
      return getProjects()
        .filter(project =>
          project.published === true &&
          project.genre === genre
        )
        .slice(0, Math.max(0, Number(limit) || 0));
    }
  };

  window.RecommendationManager = RecommendationManager;
})();
```

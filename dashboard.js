```javascript
/* =========================================
   ANIMEVERSE - DASHBOARD MANAGER
   Tableau de bord principal
========================================= */

(function () {
    "use strict";

    const KEYS = {
        projects: "animeverse_projects",
        characters: "animeverse_characters",
        episodes: "animeverse_episodes",
        worlds: "animeverse_worlds"
    };

    function readStorage(key) {
        try {
            return JSON.parse(localStorage.getItem(key)) || [];
        } catch (error) {
            console.error("Erreur de lecture :", key, error);
            return [];
        }
    }

    function updateElement(id, value) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }
    }

    function getStatistics() {
        const projects = readStorage(KEYS.projects);
        const characters = readStorage(KEYS.characters);
        const episodes = readStorage(KEYS.episodes);
        const worlds = readStorage(KEYS.worlds);

        return {
            projects: projects.length,
            characters: characters.length,
            episodes: episodes.length,
            worlds: worlds.length,
            published: projects.filter(project =>
                project.published === true &&
                project.visibility === "public"
            ).length
        };
    }

    function displayStatistics() {
        const stats = getStatistics();

        updateElement("dashboard-projects", stats.projects);
        updateElement("dashboard-characters", stats.characters);
        updateElement("dashboard-episodes", stats.episodes);
        updateElement("dashboard-worlds", stats.worlds);
        updateElement("dashboard-published", stats.published);
    }

    function displayRecentProjects() {
        const container = document.getElementById("recent-projects");

        if (!container) return;

        const projects = readStorage(KEYS.projects)
            .sort((a, b) =>
                new Date(b.updatedAt || b.createdAt || 0) -
                new Date(a.updatedAt || a.createdAt || 0)
            )
            .slice(0, 5);

        container.replaceChildren();

        if (projects.length === 0) {
            const message = document.createElement("p");
            message.textContent = "Aucun projet pour le moment.";
            container.appendChild(message);
            return;
        }

        projects.forEach(project => {
            const item = document.createElement("article");
            item.className = "dashboard-project";

            const title = document.createElement("h3");
            title.textContent = project.title || "Projet sans titre";

            const genre = document.createElement("p");
            genre.textContent = project.genre || "Genre non précisé";

            const link = document.createElement("a");
            link.href = `studio.html?id=${encodeURIComponent(project.id)}`;
            link.textContent = "Ouvrir le studio";

            item.append(title, genre, link);
            container.appendChild(item);
        });
    }

    function refresh() {
        displayStatistics();
        displayRecentProjects();
    }

    document.addEventListener("DOMContentLoaded", refresh);

    window.DashboardManager = {
        getStatistics,
        displayStatistics,
        displayRecentProjects,
        refresh
    };

})();
```

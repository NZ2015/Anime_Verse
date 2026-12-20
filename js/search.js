```javascript
/* =========================================
   ANIMEVERSE - SEARCH ENGINE
   Recherche des animes
========================================= */

(function () {
    "use strict";

    const STORAGE_KEY = "animeverse_projects";

    function getProjects() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (error) {
            console.error("Erreur de recherche :", error);
            return [];
        }
    }

    function getPublicAnimes() {
        return getProjects().filter(project =>
            project.published === true &&
            project.visibility === "public"
        );
    }

    function search(query, genre = "") {
        const normalizedQuery = query.trim().toLowerCase();

        return getPublicAnimes().filter(anime => {
            const title = (anime.title || "").toLowerCase();
            const description = (
                anime.story || anime.description || ""
            ).toLowerCase();

            const matchesText =
                !normalizedQuery ||
                title.includes(normalizedQuery) ||
                description.includes(normalizedQuery);

            const matchesGenre =
                !genre || anime.genre === genre;

            return matchesText && matchesGenre;
        });
    }

    function displayResults(results, containerId = "search-results") {
        const container = document.getElementById(containerId);

        if (!container) return;

        container.replaceChildren();

        if (results.length === 0) {
            const message = document.createElement("p");
            message.textContent = "Aucun résultat trouvé.";
            container.appendChild(message);
            return;
        }

        results.forEach(anime => {
            const card = document.createElement("article");
            card.className = "anime-card";

            const title = document.createElement("h3");
            title.textContent = anime.title || "Anime sans titre";

            const genre = document.createElement("p");
            genre.textContent = anime.genre || "Genre non précisé";

            const link = document.createElement("a");
            link.href = `anime.html?id=${encodeURIComponent(anime.id)}`;
            link.textContent = "Voir l'anime";
            link.className = "btn";

            card.append(title, genre, link);
            container.appendChild(card);
        });
    }

    function initialize() {
        const input = document.getElementById("search-input");
        const genre = document.getElementById("search-genre");

        if (!input) return;

        function update() {
            const results = search(
                input.value,
                genre?.value || ""
            );

            displayResults(results);
        }

        input.addEventListener("input", update);
        genre?.addEventListener("change", update);

        update();
    }

    document.addEventListener("DOMContentLoaded", initialize);

    window.AnimeSearch = {
        search,
        displayResults,
        getPublicAnimes
    };

})();
```

```javascript
/* =========================================
   ANIMEVERSE - CATALOGUE MANAGER
   Recherche et affichage des animes
========================================= */

(function () {
    "use strict";

    const STORAGE_KEY = "animeverse_projects";

    function getProjects() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (error) {
            console.error("Erreur catalogue :", error);
            return [];
        }
    }

    function getPublicProjects() {
        return getProjects().filter(project =>
            project.published === true &&
            project.visibility === "public"
        );
    }

    function createAnimeCard(anime) {
        const card = document.createElement("article");
        card.className = "anime-card";

        const title = document.createElement("h3");
        title.textContent = anime.title || "Anime sans titre";

        const genre = document.createElement("p");
        genre.textContent = anime.genre || "Genre non précisé";

        const description = document.createElement("p");
        description.textContent =
            anime.story || anime.description || "Aucune description disponible.";

        const link = document.createElement("a");
        link.href = `anime.html?id=${encodeURIComponent(anime.id)}`;
        link.textContent = "Découvrir l'anime";
        link.className = "btn";

        card.append(title, genre, description, link);

        return card;
    }

    function displayAnimes(animes) {
        const container = document.getElementById("anime-catalogue");

        if (!container) return;

        container.replaceChildren();

        if (animes.length === 0) {
            const message = document.createElement("p");
            message.textContent = "Aucun anime trouvé.";
            container.appendChild(message);
            return;
        }

        animes.forEach(anime => {
            container.appendChild(createAnimeCard(anime));
        });
    }

    function filterAnimes() {
        const search =
            document.getElementById("anime-search")?.value
                .trim()
                .toLowerCase() || "";

        const genre =
            document.getElementById("genre-filter")?.value || "";

        const filtered = getPublicProjects().filter(anime => {
            const matchesSearch =
                (anime.title || "").toLowerCase().includes(search) ||
                (anime.story || "").toLowerCase().includes(search);

            const matchesGenre =
                !genre || anime.genre === genre;

            return matchesSearch && matchesGenre;
        });

        displayAnimes(filtered);
    }

    function initialize() {
        document.getElementById("anime-search")
            ?.addEventListener("input", filterAnimes);

        document.getElementById("genre-filter")
            ?.addEventListener("change", filterAnimes);

        filterAnimes();
    }

    document.addEventListener("DOMContentLoaded", initialize);

    window.CatalogueManager = {
        getPublicProjects,
        filterAnimes,
        refresh: filterAnimes
    };

})();
```

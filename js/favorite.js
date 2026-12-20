```javascript
/* =========================================
   ANIMEVERSE - FAVORITES MANAGER
   Gestion des animes favoris
========================================= */

(function () {
    "use strict";

    const STORAGE_KEY = "animeverse_favorites";

    function getFavorites() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (error) {
            console.error("Erreur des favoris :", error);
            return [];
        }
    }

    function saveFavorites(favorites) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    }

    const FavoritesManager = {

        // Ajouter un anime aux favoris
        add(animeId) {
            if (!animeId) return false;

            const favorites = getFavorites();
            const id = String(animeId);

            if (favorites.includes(id)) {
                return false;
            }

            favorites.push(id);
            saveFavorites(favorites);

            return true;
        },

        // Retirer un anime des favoris
        remove(animeId) {
            const id = String(animeId);
            const favorites = getFavorites();

            const updated = favorites.filter(item => item !== id);

            saveFavorites(updated);

            return updated.length !== favorites.length;
        },

        // Vérifier si un anime est en favori
        isFavorite(animeId) {
            return getFavorites().includes(String(animeId));
        },

        // Récupérer tous les identifiants favoris
        getAll() {
            return getFavorites();
        },

        // Récupérer les détails des animes favoris
        getAnimeList() {
            const projects = JSON.parse(
                localStorage.getItem("animeverse_projects") || "[]"
            );

            const favorites = getFavorites();

            return projects.filter(project =>
                favorites.includes(String(project.id))
            );
        },

        // Vider la liste
        clear() {
            saveFavorites([]);
            return true;
        }
    };

    window.FavoritesManager = FavoritesManager;

})();
```

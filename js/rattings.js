:::writing{variant="document" id="82516"}
```javascript
/* =========================================
   ANIMEVERSE - NOTES ET ÉVALUATIONS
   Fichier : js/ratings.js
========================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "animeverse_ratings";

  function getRatings() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveRatings(ratings) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ratings));
  }

  const RatingsManager = {
    getAll(animeId) {
      return getRatings().filter(
        rating => rating.animeId === animeId
      );
    },

    add(animeId, userId, value) {
      if (!animeId || !userId) {
        throw new Error("Anime et utilisateur obligatoires.");
      }

      const score = Number(value);

      if (!Number.isInteger(score) || score < 1 || score > 5) {
        throw new Error("La note doit être comprise entre 1 et 5.");
      }

      const ratings = getRatings();

      const existingIndex = ratings.findIndex(
        rating =>
          rating.animeId === animeId &&
          rating.userId === userId
      );

      const rating = {
        id: existingIndex >= 0
          ? ratings[existingIndex].id
          : (
              crypto.randomUUID
                ? crypto.randomUUID()
                : Date.now().toString()
            ),
        animeId,
        userId,
        value: score,
        updatedAt: new Date().toISOString()
      };

      if (existingIndex >= 0) {
        ratings[existingIndex] = rating;
      } else {
        ratings.push(rating);
      }

      saveRatings(ratings);

      return rating;
    },

    getAverage(animeId) {
      const ratings = this.getAll(animeId);

      if (!ratings.length) {
        return {
          average: 0,
          total: 0
        };
      }

      const total = ratings.reduce(
        (sum, rating) => sum + rating.value,
        0
      );

      return {
        average: Number((total / ratings.length).toFixed(1)),
        total: ratings.length
      };
    },

    getUserRating(animeId, userId) {
      return getRatings().find(
        rating =>
          rating.animeId === animeId &&
          rating.userId === userId
      ) || null;
    },

    delete(animeId, userId) {
      const ratings = getRatings();

      const updated = ratings.filter(
        rating =>
          rating.animeId !== animeId ||
          rating.userId !== userId
      );

      saveRatings(updated);

      return updated.length !== ratings.length;
    }
  };

  window.RatingsManager = RatingsManager;
})();
```
:::

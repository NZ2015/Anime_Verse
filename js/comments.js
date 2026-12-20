```javascript
/* =========================================
   ANIMEVERSE - COMMENTAIRES
   Fichier : js/comments.js
========================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "animeverse_comments";

  function getComments() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveComments(comments) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
  }

  const CommentsManager = {
    getAll(animeId) {
      return getComments()
        .filter(comment => comment.animeId === animeId)
        .sort((a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
        );
    },

    add(animeId, author, message) {
      if (!animeId || !author || !message) {
        throw new Error("Tous les champs sont obligatoires.");
      }

      const comments = getComments();

      const comment = {
        id: crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now().toString(),
        animeId,
        author: String(author).trim(),
        message: String(message).trim(),
        createdAt: new Date().toISOString()
      };

      if (!comment.message || !comment.author) {
        throw new Error("Le commentaire ne peut pas être vide.");
      }

      comments.push(comment);
      saveComments(comments);

      return comment;
    },

    delete(commentId) {
      const comments = getComments();
      const updated = comments.filter(
        comment => comment.id !== commentId
      );

      saveComments(updated);

      return updated.length !== comments.length;
    },

    count(animeId) {
      return getComments().filter(
        comment => comment.animeId === animeId
      ).length;
    },

    clear(animeId) {
      const updated = getComments().filter(
        comment => comment.animeId !== animeId
      );

      saveComments(updated);
      return true;
    }
  };

  window.CommentsManager = CommentsManager;
})();
```

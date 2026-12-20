```javascript
/* =========================================
   ANIMEVERSE - RACCOURCIS CLAVIER
   Fichier : js/shortcuts.js
========================================= */

(function () {
  "use strict";

  const shortcuts = {
    "ctrl+k": () => {
      const search = document.querySelector(
        "#search, #anime-search, #search-input"
      );

      if (search) {
        search.focus();
      }
    },

    "ctrl+s": event => {
      event.preventDefault();

      const saveButton = document.querySelector(
        "#save-project, #save-profile, [data-save]"
      );

      if (saveButton) {
        saveButton.click();
      }
    },

    "escape": () => {
      document.querySelectorAll(
        ".modal.active, .menu.active"
      ).forEach(element => {
        element.classList.remove("active");
      });
    }
  };

  document.addEventListener("keydown", event => {
    const target = event.target;

    if (
      target &&
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName) &&
      event.key.toLowerCase() !== "escape" &&
      !(event.ctrlKey && event.key.toLowerCase() === "s")
    ) {
      return;
    }

    const key = [
      event.ctrlKey ? "ctrl" : "",
      event.shiftKey ? "shift" : "",
      event.altKey ? "alt" : "",
      event.key.toLowerCase()
    ].filter(Boolean).join("+");

    const action = shortcuts[key];

    if (action) {
      event.preventDefault();
      action(event);
    }
  });

  window.AnimeVerseShortcuts = {
    getAvailable() {
      return ["Ctrl + K : Rechercher", "Ctrl + S : Enregistrer", "Échap : Fermer"];
    }
  };
})();
```

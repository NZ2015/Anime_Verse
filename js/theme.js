```javascript
/* =========================================
   ANIMEVERSE - GESTION DES THÈMES
   Fichier : js/theme.js
========================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "animeverse_theme";

  const themes = {
    dark: {
      background: "#0b0914",
      surface: "#151122",
      text: "#ffffff",
      muted: "#a7a1b5",
      accent: "#9333ea"
    },

    light: {
      background: "#f5f3fa",
      surface: "#ffffff",
      text: "#191426",
      muted: "#716b7d",
      accent: "#7c3aed"
    }
  };

  const ThemeManager = {
    getCurrent() {
      return localStorage.getItem(STORAGE_KEY) || "dark";
    },

    apply(themeName) {
      const selectedTheme = themes[themeName];

      if (!selectedTheme) {
        console.warn("Thème inconnu :", themeName);
        return false;
      }

      const root = document.documentElement;

      Object.entries(selectedTheme).forEach(([name, value]) => {
        root.style.setProperty(`--${name}`, value);
      });

      root.dataset.theme = themeName;

      localStorage.setItem(STORAGE_KEY, themeName);

      return true;
    },

    toggle() {
      const nextTheme = this.getCurrent() === "dark"
        ? "light"
        : "dark";

      this.apply(nextTheme);

      return nextTheme;
    },

    getAvailableThemes() {
      return Object.keys(themes);
    },

    initialize() {
      const savedTheme = this.getCurrent();
      this.apply(savedTheme);
    }
  };

  window.ThemeManager = ThemeManager;

  document.addEventListener("DOMContentLoaded", () => {
    ThemeManager.initialize();
  });
})();
```

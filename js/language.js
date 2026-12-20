```javascript
/* =========================================
   ANIMEVERSE - GESTION DES LANGUES
   Fichier : js/language.js
========================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "animeverse_language";

  const translations = {
    fr: {
      home: "Accueil",
      dashboard: "Tableau de bord",
      create: "Créer un anime",
      catalogue: "Catalogue",
      library: "Bibliothèque",
      settings: "Paramètres",
      profile: "Mon profil",
      search: "Rechercher",
      save: "Enregistrer",
      cancel: "Annuler",
      delete: "Supprimer",
      publish: "Publier",
      episodes: "Épisodes",
      characters: "Personnages",
      stories: "Histoires",
      worlds: "Univers"
    },

    en: {
      home: "Home",
      dashboard: "Dashboard",
      create: "Create an anime",
      catalogue: "Catalogue",
      library: "Library",
      settings: "Settings",
      profile: "My profile",
      search: "Search",
      save: "Save",
      cancel: "Cancel",
      delete: "Delete",
      publish: "Publish",
      episodes: "Episodes",
      characters: "Characters",
      stories: "Stories",
      worlds: "Worlds"
    },

    es: {
      home: "Inicio",
      dashboard: "Panel de control",
      create: "Crear un anime",
      catalogue: "Catálogo",
      library: "Biblioteca",
      settings: "Configuración",
      profile: "Mi perfil",
      search: "Buscar",
      save: "Guardar",
      cancel: "Cancelar",
      delete: "Eliminar",
      publish: "Publicar",
      episodes: "Episodios",
      characters: "Personajes",
      stories: "Historias",
      worlds: "Universos"
    }
  };

  const LanguageManager = {
    getCurrent() {
      return localStorage.getItem(STORAGE_KEY) || "fr";
    },

    setLanguage(language) {
      if (!translations[language]) {
        return false;
      }

      localStorage.setItem(STORAGE_KEY, language);
      document.documentElement.lang = language;
      this.applyTranslations();

      return true;
    },

    translate(key) {
      const language = this.getCurrent();

      return translations[language]?.[key] ||
        translations.fr[key] ||
        key;
    },

    applyTranslations() {
      document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        element.textContent = this.translate(key);
      });
    },

    getAvailableLanguages() {
      return Object.keys(translations);
    },

    initialize() {
      document.documentElement.lang = this.getCurrent();
      this.applyTranslations();
    }
  };

  window.LanguageManager = LanguageManager;

  document.addEventListener("DOMContentLoaded", () => {
    LanguageManager.initialize();
  });
})();
```

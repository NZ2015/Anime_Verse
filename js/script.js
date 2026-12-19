:::writing{variant="document" id="62147"}
```javascript
/* =====================================
   ANIMEVERSE - SCRIPT PRINCIPAL
===================================== */

"use strict";

// Récupération des données locales
const AnimeVerse = {

  getData(key, fallback = []) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (error) {
      console.error("Erreur de lecture :", error);
      return fallback;
    }
  },

  saveData(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error("Erreur d'enregistrement :", error);
      return false;
    }
  },

  getProjects() {
    return this.getData("animeverse_projects");
  },

  getCharacters() {
    return this.getData("animeverse_characters");
  },

  getEpisodes() {
    return this.getData("animeverse_episodes");
  }
};

// Notification
function showNotification(message, type = "success") {
  let notification = document.getElementById("animeverse-notification");

  if (!notification) {
    notification = document.createElement("div");
    notification.id = "animeverse-notification";

    Object.assign(notification.style, {
      position: "fixed",
      top: "20px",
      right: "20px",
      zIndex: "9999",
      padding: "15px 20px",
      borderRadius: "10px",
      color: "white",
      maxWidth: "90%",
      boxShadow: "0 5px 20px rgba(0,0,0,.3)"
    });

    document.body.appendChild(notification);
  }

  notification.style.background =
    type === "error" ? "#b83250" : "#6d28d9";

  notification.textContent = message;
  notification.style.display = "block";

  clearTimeout(notification.hideTimer);

  notification.hideTimer = setTimeout(() => {
    notification.style.display = "none";
  }, 3000);
}

// Menu mobile
function toggleMenu() {
  const menu = document.getElementById("mainMenu");

  if (menu) {
    menu.classList.toggle("menu-open");
  }
}

// Confirmation de suppression
function confirmDelete(message = "Confirmer cette suppression ?") {
  return window.confirm(message);
}

// Génération d'identifiant
function generateId() {
  if (window.crypto && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return Date.now().toString(36) +
    Math.random().toString(36).slice(2);
}

// Recherche dans une liste
function searchItems(items, query, fields = ["title", "name"]) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) return items;

  return items.filter(item =>
    fields.some(field =>
      String(item[field] || "")
        .toLowerCase()
        .includes(normalizedQuery)
    )
  );
}

// Formatage de date
function formatDate(date) {
  const value = new Date(date);

  if (Number.isNaN(value.getTime())) {
    return "Date inconnue";
  }

  return value.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

// Mise à jour des statistiques
function updateAnimeVerseStats() {
  const projects = AnimeVerse.getProjects();
  const characters = AnimeVerse.getCharacters();
  const episodes = AnimeVerse.getEpisodes();

  const stats = {
    projects: projects.length,
    characters: characters.length,
    episodes: episodes.length,
    published: projects.filter(project => project.published === true).length
  };

  Object.entries(stats).forEach(([key, value]) => {
    const element = document.querySelector(`[data-stat="${key}"]`);

    if (element) {
      element.textContent = value;
    }
  });

  return stats;
}

// Initialisation générale
document.addEventListener("DOMContentLoaded", () => {

  // Année automatique dans le pied de page
  const year = document.getElementById("currentYear");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Boutons de menu
  document.querySelectorAll("[data-menu-toggle]").forEach(button => {
    button.addEventListener("click", toggleMenu);
  });

  // Liens de navigation actifs
  const currentPage = location.pathname.split("/").pop();

  document.querySelectorAll("nav a, .sidebar a").forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.classList.add("active");
    }
  });

  updateAnimeVerseStats();

});

// Fonctions accessibles aux autres fichiers
window.AnimeVerse = AnimeVerse;
window.showNotification = showNotification;
window.toggleMenu = toggleMenu;
window.confirmDelete = confirmDelete;
window.generateId = generateId;
window.searchItems = searchItems;
window.formatDate = formatDate;
window.updateAnimeVerseStats = updateAnimeVerseStats;
```
:::

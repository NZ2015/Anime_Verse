```javascript
/* =========================================
   ANIMEVERSE - PROFILE MANAGER
   Gestion des profils des créateurs
========================================= */

(function () {
    "use strict";

    const PROFILE_KEY = "animeverse_profile";
    const PROJECTS_KEY = "animeverse_projects";

    function getProfile() {
        try {
            return JSON.parse(localStorage.getItem(PROFILE_KEY)) || {
                name: "Créateur AnimeVerse",
                bio: "",
                avatar: ""
            };
        } catch {
            return {
                name: "Créateur AnimeVerse",
                bio: "",
                avatar: ""
            };
        }
    }

    function saveProfile(profile) {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    }

    function getProjects() {
        try {
            return JSON.parse(localStorage.getItem(PROJECTS_KEY)) || [];
        } catch {
            return [];
        }
    }

    function displayProfile() {
        const profile = getProfile();

        const name = document.getElementById("profile-name");
        const bio = document.getElementById("profile-bio");
        const avatar = document.getElementById("profile-avatar");

        if (name) name.value = profile.name || "";
        if (bio) bio.value = profile.bio || "";
        if (avatar && profile.avatar) {
            avatar.textContent = profile.avatar;
        }

        updateStatistics();
    }

    function updateStatistics() {
        const projects = getProjects();

        const total = document.getElementById("profile-project-count");
        const published = document.getElementById("profile-published-count");

        if (total) total.textContent = projects.length;

        if (published) {
            published.textContent = projects.filter(project =>
                project.published === true
            ).length;
        }
    }

    function saveChanges() {
        const profile = {
            ...getProfile(),
            name: document.getElementById("profile-name")?.value.trim()
                || "Créateur AnimeVerse",
            bio: document.getElementById("profile-bio")?.value.trim() || "",
            updatedAt: new Date().toISOString()
        };

        saveProfile(profile);

        const message = document.getElementById("profile-message");

        if (message) {
            message.textContent = "Profil enregistré avec succès.";
        }

        updateStatistics();
    }

    function initialize() {
        displayProfile();

        document.getElementById("save-profile")
            ?.addEventListener("click", saveChanges);
    }

    document.addEventListener("DOMContentLoaded", initialize);

    window.ProfileManager = {
        getProfile,
        saveProfile,
        updateStatistics
    };

})();
```

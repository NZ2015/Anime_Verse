```javascript
/* =========================================
   ANIMEVERSE - ANIME MANAGER
   Gestion des projets anime
========================================= */

(function () {
    "use strict";

    const STORAGE_KEY = "animeverse_projects";

    function getProjects() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (error) {
            console.error("Erreur projets :", error);
            return [];
        }
    }

    function saveProjects(projects) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    }

    const AnimeManager = {

        // Créer un projet
        create(data = {}) {
            if (!data.title || !data.title.trim()) {
                throw new Error("Le titre de l'anime est obligatoire.");
            }

            const projects = getProjects();

            const project = {
                id: crypto.randomUUID(),
                title: data.title.trim(),
                genre: data.genre || "Aventure",
                style: data.style || "Anime",
                universe: data.universe || "",
                story: data.story || "",
                episodes: Number(data.episodes) || 12,
                published: false,
                visibility: "private",
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };

            projects.push(project);
            saveProjects(projects);

            return project;
        },

        // Récupérer tous les projets
        getAll() {
            return getProjects();
        },

        // Récupérer un projet par son identifiant
        getById(id) {
            return getProjects().find(project =>
                String(project.id) === String(id)
            ) || null;
        },

        // Modifier un projet
        update(id, changes = {}) {
            const projects = getProjects();

            const index = projects.findIndex(project =>
                String(project.id) === String(id)
            );

            if (index === -1) {
                throw new Error("Projet introuvable.");
            }

            projects[index] = {
                ...projects[index],
                ...changes,
                id: projects[index].id,
                updatedAt: new Date().toISOString()
            };

            saveProjects(projects);

            return projects[index];
        },

        // Supprimer un projet
        delete(id) {
            const projects = getProjects();

            const updated = projects.filter(project =>
                String(project.id) !== String(id)
            );

            saveProjects(updated);

            return updated.length !== projects.length;
        },

        // Récupérer les projets publiés
        getPublished() {
            return getProjects().filter(project =>
                project.published === true &&
                project.visibility === "public"
            );
        }
    };

    window.AnimeManager = AnimeManager;

})();
```

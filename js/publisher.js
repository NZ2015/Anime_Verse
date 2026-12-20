```javascript
/* =========================================
   ANIMEVERSE - PUBLISHER MANAGER
   Gestion de la publication des animes
========================================= */

(function () {
    "use strict";

    const STORAGE_KEY = "animeverse_projects";

    function getProjects() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (error) {
            console.error("Erreur de lecture des projets :", error);
            return [];
        }
    }

    function saveProjects(projects) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    }

    function findProject(projects, projectId) {
        return projects.find(project => String(project.id) === String(projectId));
    }

    const PublisherManager = {

        // Publier un anime
        publish(projectId, visibility = "public") {
            const projects = getProjects();
            const project = findProject(projects, projectId);

            if (!project) {
                return {
                    success: false,
                    message: "Projet introuvable."
                };
            }

            project.published = visibility === "public";
            project.visibility = visibility;
            project.publishedAt = new Date().toISOString();
            project.updatedAt = new Date().toISOString();

            saveProjects(projects);

            return {
                success: true,
                message: visibility === "public"
                    ? "Anime publié avec succès."
                    : "Anime enregistré comme privé.",
                project
            };
        },

        // Retirer un anime du catalogue public
        unpublish(projectId) {
            const projects = getProjects();
            const project = findProject(projects, projectId);

            if (!project) {
                return {
                    success: false,
                    message: "Projet introuvable."
                };
            }

            project.published = false;
            project.visibility = "private";
            project.updatedAt = new Date().toISOString();

            saveProjects(projects);

            return {
                success: true,
                message: "Publication retirée.",
                project
            };
        },

        // Obtenir tous les animes publics
        getPublicProjects() {
            return getProjects().filter(project =>
                project.published === true &&
                project.visibility === "public"
            );
        },

        // Obtenir les projets d'un créateur
        getCreatorProjects() {
            return getProjects();
        },

        // Vérifier si un anime est publié
        isPublished(projectId) {
            const project = findProject(getProjects(), projectId);
            return project ? project.published === true : false;
        },

        // Modifier la visibilité
        setVisibility(projectId, visibility) {
            if (!["public", "private"].includes(visibility)) {
                return {
                    success: false,
                    message: "Visibilité invalide."
                };
            }

            return this.publish(projectId, visibility);
        }
    };

    window.PublisherManager = PublisherManager;

})();
```

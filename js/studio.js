```javascript
/* =========================================
   ANIMEVERSE - STUDIO CONTROLLER
   Gestion de l'espace de création
========================================= */

(function () {
    "use strict";

    const PROJECTS_KEY = "animeverse_projects";

    const params = new URLSearchParams(window.location.search);
    const projectId = params.get("id");

    function getProjects() {
        try {
            return JSON.parse(localStorage.getItem(PROJECTS_KEY)) || [];
        } catch {
            return [];
        }
    }

    function getProject() {
        return getProjects().find(project =>
            String(project.id) === String(projectId)
        );
    }

    function showMessage(message, type = "info") {
        const element = document.getElementById("studio-message");

        if (element) {
            element.textContent = message;
            element.dataset.type = type;
        }
    }

    function displayProject(project) {
        const title = document.getElementById("project-title");
        const description = document.getElementById("project-description");

        if (title) title.value = project.title || "";
        if (description) description.value = project.story || "";
    }

    function saveProject() {
        const projects = getProjects();
        const project = projects.find(item =>
            String(item.id) === String(projectId)
        );

        if (!project) {
            showMessage("Projet introuvable.", "error");
            return;
        }

        project.title =
            document.getElementById("project-title")?.value || project.title;

        project.story =
            document.getElementById("project-description")?.value || "";

        project.updatedAt = new Date().toISOString();

        localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));

        showMessage("Projet enregistré.", "success");
    }

    async function generateContent(type) {
        const description =
            document.getElementById("project-description")?.value || "";

        const project = getProject();

        if (!project) {
            showMessage("Projet introuvable.", "error");
            return;
        }

        if (!description.trim()) {
            showMessage("Ajoute une description avant de générer.", "error");
            return;
        }

        if (!window.AnimeAI) {
            showMessage("Le moteur IA n'est pas chargé.", "error");
            return;
        }

        showMessage("Génération en cours...");

        try {
            const result = await window.AnimeAI.generate({
                title: project.title,
                genre: project.genre,
                style: project.style,
                universe: project.universe,
                description,
                type
            });

            const output = document.getElementById("ai-result");

            if (output) {
                output.textContent = typeof result === "string"
                    ? result
                    : JSON.stringify(result, null, 2);
            }

            showMessage("Génération terminée.", "success");

        } catch (error) {
            showMessage(error.message || "Erreur de génération.", "error");
        }
    }

    function initialize() {
        const project = getProject();

        if (!project) {
            showMessage("Aucun projet trouvé. Retourne au tableau de bord.", "error");
            return;
        }

        displayProject(project);

        document.getElementById("save-project")
            ?.addEventListener("click", saveProject);

        document.querySelectorAll("[data-generate]")
            .forEach(button => {
                button.addEventListener("click", () => {
                    generateContent(button.dataset.generate);
                });
            });
    }

    document.addEventListener("DOMContentLoaded", initialize);

})();
```

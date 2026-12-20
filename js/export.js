```javascript
/* =========================================
   ANIMEVERSE - EXPORT ET SAUVEGARDE
   Fichier : js/export.js
========================================= */

(function () {
  "use strict";

  const STORAGE_KEYS = [
    "animeverse_projects",
    "animeverse_characters",
    "animeverse_worlds",
    "animeverse_stories",
    "animeverse_episodes",
    "animeverse_timelines"
  ];

  const ExportManager = {
    createBackup() {
      const backup = {
        application: "AnimeVerse",
        version: "1.0.0",
        exportedAt: new Date().toISOString(),
        data: {}
      };

      STORAGE_KEYS.forEach(key => {
        try {
          backup.data[key] = JSON.parse(
            localStorage.getItem(key) || "[]"
          );
        } catch (error) {
          backup.data[key] = null;
        }
      });

      return backup;
    },

    downloadBackup() {
      const backup = this.createBackup();

      const blob = new Blob(
        [JSON.stringify(backup, null, 2)],
        { type: "application/json" }
      );

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `animeverse-backup-${Date.now()}.json`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);
    },

    restoreBackup(file) {
      return new Promise((resolve, reject) => {
        if (!file) {
          reject(new Error("Aucun fichier sélectionné."));
          return;
        }

        const reader = new FileReader();

        reader.onload = () => {
          try {
            const backup = JSON.parse(reader.result);

            if (
              backup.application !== "AnimeVerse" ||
              !backup.data ||
              typeof backup.data !== "object"
            ) {
              throw new Error("Fichier de sauvegarde invalide.");
            }

            STORAGE_KEYS.forEach(key => {
              if (Object.prototype.hasOwnProperty.call(backup.data, key)) {
                localStorage.setItem(
                  key,
                  JSON.stringify(backup.data[key])
                );
              }
            });

            resolve(true);
          } catch (error) {
            reject(error);
          }
        };

        reader.onerror = () => {
          reject(new Error("Impossible de lire le fichier."));
        };

        reader.readAsText(file);
      });
    }
  };

  window.ExportManager = ExportManager;
})();
```

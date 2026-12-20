```javascript
/* =========================================
   ANIMEVERSE - UPLOAD MANAGER
   Sélection et validation des fichiers
========================================= */

(function () {
    "use strict";

    const UploadManager = {

        // Types de fichiers autorisés
        allowedTypes: {
            image: ["image/jpeg", "image/png", "image/webp"],
            video: ["video/mp4", "video/webm"]
        },

        // Vérifier un fichier
        validate(file, category) {
            if (!file) {
                throw new Error("Aucun fichier sélectionné.");
            }

            const allowed = this.allowedTypes[category];

            if (!allowed) {
                throw new Error("Catégorie de fichier inconnue.");
            }

            if (!allowed.includes(file.type)) {
                throw new Error("Format de fichier non autorisé.");
            }

            const maxSize = category === "video"
                ? 500 * 1024 * 1024
                : 10 * 1024 * 1024;

            if (file.size > maxSize) {
                throw new Error("Le fichier est trop volumineux.");
            }

            return true;
        },

        // Prévisualiser une image
        previewImage(file, imageElement) {
            this.validate(file, "image");

            if (!imageElement) {
                throw new Error("Élément image introuvable.");
            }

            const url = URL.createObjectURL(file);

            imageElement.src = url;

            imageElement.onload = () => {
                URL.revokeObjectURL(url);
            };

            return url;
        },

        // Prévisualiser une vidéo
        previewVideo(file, videoElement) {
            this.validate(file, "video");

            if (!videoElement) {
                throw new Error("Élément vidéo introuvable.");
            }

            const url = URL.createObjectURL(file);

            videoElement.src = url;
            videoElement.controls = true;

            return url;
        },

        // Connecter un champ de sélection
        connect(inputId, category, callback) {
            const input = document.getElementById(inputId);

            if (!input) {
                console.error("Champ de fichier introuvable :", inputId);
                return;
            }

            input.addEventListener("change", event => {
                const file = event.target.files?.[0];

                if (!file) return;

                try {
                    this.validate(file, category);

                    if (typeof callback === "function") {
                        callback(file);
                    }

                } catch (error) {
                    if (window.NotificationManager) {
                        window.NotificationManager.add(
                            error.message,
                            "error"
                        );
                    } else {
                        alert(error.message);
                    }

                    input.value = "";
                }
            });
        }
    };

    window.UploadManager = UploadManager;

})();
```

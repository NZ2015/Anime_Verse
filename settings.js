```javascript
/* =========================================
   ANIMEVERSE - SETTINGS MANAGER
   Gestion des paramètres utilisateur
========================================= */

(function () {
    "use strict";

    const STORAGE_KEY = "animeverse_settings";

    const DEFAULT_SETTINGS = {
        language: "fr",
        theme: "dark",
        animations: true,
        autoplay: false,
        notifications: true
    };

    function getSettings() {
        try {
            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            ) || {};

            return {
                ...DEFAULT_SETTINGS,
                ...saved
            };
        } catch (error) {
            console.error("Erreur paramètres :", error);
            return { ...DEFAULT_SETTINGS };
        }
    }

    function saveSettings(settings) {
        const updated = {
            ...getSettings(),
            ...settings,
            updatedAt: new Date().toISOString()
        };

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(updated)
        );

        applySettings(updated);

        return updated;
    }

    function applySettings(settings) {
        document.documentElement.dataset.theme = settings.theme;

        document.documentElement.lang = settings.language;

        document.documentElement.classList.toggle(
            "no-animations",
            !settings.animations
        );
    }

    function initialize() {
        const settings = getSettings();

        applySettings(settings);

        const language = document.getElementById("setting-language");
        const theme = document.getElementById("setting-theme");
        const animations = document.getElementById("setting-animations");
        const autoplay = document.getElementById("setting-autoplay");
        const notifications = document.getElementById("setting-notifications");
        const saveButton = document.getElementById("save-settings");

        if (language) language.value = settings.language;
        if (theme) theme.value = settings.theme;
        if (animations) animations.checked = settings.animations;
        if (autoplay) autoplay.checked = settings.autoplay;
        if (notifications) notifications.checked = settings.notifications;

        saveButton?.addEventListener("click", () => {
            const updated = saveSettings({
                language: language?.value || "fr",
                theme: theme?.value || "dark",
                animations: animations?.checked ?? true,
                autoplay: autoplay?.checked ?? false,
                notifications: notifications?.checked ?? true
            });

            const message = document.getElementById("settings-message");

            if (message) {
                message.textContent = "Paramètres enregistrés.";
            }

            return updated;
        });
    }

    document.addEventListener("DOMContentLoaded", initialize);

    window.AnimeVerseSettings = {
        get: getSettings,
        save: saveSettings,
        apply: applySettings,
        reset() {
            localStorage.removeItem(STORAGE_KEY);
            applySettings(DEFAULT_SETTINGS);
            return { ...DEFAULT_SETTINGS };
        }
    };

})();
```

```javascript
/* =========================================
   ANIMEVERSE - ASSISTANT IA
   Fichier : js/ai-assistant.js
========================================= */

(function () {
  "use strict";

  const API_URL = "/api/generate-anime";

  async function requestAI(type, data = {}) {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        type,
        ...data
      })
    });

    let result;

    try {
      result = await response.json();
    } catch {
      throw new Error("Le serveur a retourné une réponse invalide.");
    }

    if (!response.ok || result.success === false) {
      throw new Error(
        result.message || "La génération IA a échoué."
      );
    }

    return result;
  }

  const AIAssistant = {
    generateAnime(data) {
      return requestAI("anime", data);
    },

    generateStory(data) {
      return requestAI("story", data);
    },

    generateCharacter(data) {
      return requestAI("character", data);
    },

    generateWorld(data) {
      return requestAI("world", data);
    },

    generateEpisode(data) {
      return requestAI("episode", data);
    },

    generateScene(data) {
      return requestAI("scene", data);
    },

    async checkConnection() {
      try {
        const response = await fetch(API_URL, {
          method: "GET"
        });

        return response.ok;
      } catch {
        return false;
      }
    }
  };

  window.AIAssistant = AIAssistant;
})();
```

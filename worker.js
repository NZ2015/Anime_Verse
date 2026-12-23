```javascript
// ==========================================
// ANIMEVERSE — POINT D'ENTRÉE CLOUDFLARE
// ==========================================

import aiAPI from "./api/ai.js";
import healthAI from "./api/health-ai.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // Vérifier le moteur IA
    if (pathname === "/api/health-ai") {
      return healthAI.fetch(request, env);
    }

    // Recevoir les demandes de génération
    if (
      pathname === "/api/ai" ||
      pathname === "/api/generate-anime"
    ) {
      return aiAPI.fetch(request, env);
    }

    // Servir les pages et ressources du site
    return env.ASSETS.fetch(request);
  }
};
```

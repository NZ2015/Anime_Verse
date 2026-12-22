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

    // Vérification du moteur IA
    if (pathname === "/api/health-ai") {
      return healthAI.fetch(request, env);
    }

    // Réception des demandes destinées à l'IA
    if (pathname === "/api/ai") {
      return aiAPI.fetch(request, env);
    }

    // Les autres fichiers sont servis normalement
    return env.ASSETS.fetch(request);
  }
};
```

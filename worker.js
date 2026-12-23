
// ==========================================
// ANIMEVERSE — POINT D'ENTRÉE CLOUDFLARE
// ==========================================

import aiAPI from "./api/ai.js";
import healthAI from "./api/health-ai.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    if (pathname === "/api/health-ai") {
      return healthAI.fetch(request, env);
    }

    if (
      pathname === "/api/ai" ||
      pathname === "/api/generate-anime"
    ) {
      return aiAPI.fetch(request, env);
    }

    return env.ASSETS.fetch(request);
  }
};

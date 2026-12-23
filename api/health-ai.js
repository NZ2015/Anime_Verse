```javascript
// ==========================================
// ANIMEVERSE — VÉRIFICATION DU MOTEUR IA
// CLOUDFLARE WORKERS
// ==========================================

export default {
  async fetch(request) {
    const headers = {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    };

    if (request.method !== "GET") {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Méthode non autorisée."
        }),
        {
          status: 405,
          headers: {
            ...headers,
            "Allow": "GET"
          }
        }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        service: "AnimeVerse AI",
        status: "online",
        message: "Le point de contrôle fonctionne.",
        aiConfigured: false
      }),
      {
        status: 200,
        headers
      }
    );
  }
};
```

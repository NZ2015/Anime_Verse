```javascript
// ==========================================
// ANIMEVERSE — API DU MOTEUR IA
// Cloudflare Workers
// ==========================================

export default {
  async fetch(request, env) {
    const headers = {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    };

    if (request.method !== "POST") {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Utilise la méthode POST."
        }),
        {
          status: 405,
          headers: {
            ...headers,
            "Allow": "POST"
          }
        }
      );
    }

    try {
      const data = await request.json();
      const prompt = data.prompt;

      if (typeof prompt !== "string" || !prompt.trim()) {
        return new Response(
          JSON.stringify({
            success: false,
            message: "Une description est nécessaire."
          }),
          { status: 400, headers }
        );
      }

      if (prompt.length > 5000) {
        return new Response(
          JSON.stringify({
            success: false,
            message: "La description est trop longue."
          }),
          { status: 400, headers }
        );
      }

      return new Response(
        JSON.stringify({
          success: true,
          status: "received",
          message: "Ta demande a été reçue. Le moteur IA doit encore être connecté.",
          prompt: prompt.trim(),
          generated: false
        }),
        { status: 200, headers }
      );

    } catch (error) {
      return new Response(
        JSON.stringify({
          success: false,
          message: "Impossible de lire la demande."
        }),
        { status: 400, headers }
      );
    }
  }
};
```

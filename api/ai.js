```javascript
// ==========================================
// ANIMEVERSE — API DU MOTEUR IA
// CLOUDFLARE WORKERS
// ==========================================

export default {
  async fetch(request) {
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

      const description =
        typeof data.description === "string"
          ? data.description
          : data.prompt;

      if (
        typeof description !== "string" ||
        !description.trim()
      ) {
        return new Response(
          JSON.stringify({
            success: false,
            message: "Une description est nécessaire."
          }),
          { status: 400, headers }
        );
      }

      if (description.length > 5000) {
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
          generated: false,
          result: {
            title: data.title || "Projet sans titre",
            type: data.type || "story",
            message:
              "Ta demande a été reçue. Le fournisseur IA doit encore être connecté."
          }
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

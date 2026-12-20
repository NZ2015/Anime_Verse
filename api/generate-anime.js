```javascript
/* =========================================
   ANIMEVERSE - AI GENERATION API
   Point d'entrée du moteur IA
========================================= */

export default async function handler(req, res) {
    // Autoriser uniquement les requêtes POST
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Méthode non autorisée."
        });
    }

    try {
        const {
            title,
            genre,
            style,
            universe,
            description,
            type
        } = req.body || {};

        // Vérifier la demande
        if (!description || !description.trim()) {
            return res.status(400).json({
                success: false,
                message: "Une description est nécessaire."
            });
        }

        const allowedTypes = [
            "story",
            "character",
            "world",
            "episode"
        ];

        if (!allowedTypes.includes(type)) {
            return res.status(400).json({
                success: false,
                message: "Type de génération invalide."
            });
        }

        /*
         * Le moteur IA sera connecté ici.
         * La clé API devra être enregistrée dans
         * les variables d'environnement de Vercel.
         */

        if (!process.env.AI_API_URL || !process.env.AI_API_KEY) {
            return res.status(503).json({
                success: false,
                message: "Le moteur IA n'est pas encore configuré."
            });
        }

        const aiResponse = await fetch(process.env.AI_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.AI_API_KEY}`
            },
            body: JSON.stringify({
                title,
                genre,
                style,
                universe,
                description,
                type
            })
        });

        const result = await aiResponse.json();

        if (!aiResponse.ok) {
            return res.status(502).json({
                success: false,
                message: "Le fournisseur IA a rencontré une erreur."
            });
        }

        return res.status(200).json({
            success: true,
            result
        });

    } catch (error) {
        console.error("AnimeVerse AI error:", error);

        return res.status(500).json({
            success: false,
            message: "Une erreur interne est survenue."
        });
    }
}
```

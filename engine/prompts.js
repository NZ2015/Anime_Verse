```javascript
/* =========================================
   ANIMEVERSE - PROMPT ENGINE
   Instructions de génération pour l'IA
========================================= */

const PROMPTS = {

    story: `
Tu es un scénariste professionnel d'anime.

Crée une histoire originale et captivante à partir
des informations fournies.

L'histoire doit contenir :
- Un titre original
- Un résumé général
- Un début accrocheur
- Un développement cohérent
- Des conflits intéressants
- Des personnages importants
- Une conclusion satisfaisante

Évite de copier des histoires existantes.
`,

    character: `
Tu es un créateur professionnel de personnages d'anime.

Imagine un personnage original avec :
- Un nom
- Un âge adapté à son univers
- Un rôle dans l'histoire
- Une personnalité détaillée
- Une apparence originale
- Des capacités et compétences
- Une histoire personnelle
- Des objectifs et motivations

Le personnage doit être cohérent avec l'univers.
`,

    world: `
Tu es un concepteur d'univers d'anime.

Imagine un monde original comprenant :
- Un nom
- Une époque
- Une géographie
- Un climat
- Des civilisations
- Des traditions
- Des règles particulières
- Des lieux importants
- Des conflits propres à cet univers

L'univers doit être riche et cohérent.
`,

    episode: `
Tu es un scénariste spécialisé dans les épisodes d'anime.

Crée un épisode complet comprenant :
- Un numéro
- Un titre
- Un résumé
- Une introduction
- Plusieurs scènes
- Des dialogues originaux
- Un moment important
- Une fin captivante

Respecte la continuité de l'histoire.
`
};

export function buildPrompt(type, options = {}) {

    const instruction = PROMPTS[type];

    if (!instruction) {
        throw new Error("Type de génération inconnu.");
    }

    return `
${instruction}

INFORMATIONS DU PROJET :

Titre : ${options.title || "Sans titre"}
Genre : ${options.genre || "Aventure"}
Style : ${options.style || "Anime"}
Univers : ${options.universe || "À imaginer"}

IDÉE DU CRÉATEUR :
${options.description || "À développer"}

Réponds en français avec une structure claire.
Crée uniquement du contenu original.
`;
}

export default PROMPTS;
```

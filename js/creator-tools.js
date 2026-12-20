```javascript
/* =========================================
   ANIMEVERSE - OUTILS DE CRÉATION
   Fichier : js/creator-tools.js
========================================= */

(function () {
  "use strict";

  const CreatorTools = {
    generateTitle(genre = "Aventure") {
      const firstWords = [
        "Les Chroniques de",
        "Le Royaume de",
        "La Légende de",
        "Les Héritiers de",
        "Le Destin de",
        "L'Éveil de"
      ];

      const endings = {
        "Action": ["l'Ultime Guerrier", "la Guerre des Ombres"],
        "Aventure": ["l'Horizon Perdu", "la Terre Oubliée"],
        "Fantastique": ["la Lune Éternelle", "l'Empire Mystique"],
        "Science-fiction": ["la Galaxie Infinie", "la Dernière Étoile"],
        "Romance": ["deux Destins", "l'Amour Interdit"],
        "Horreur": ["la Nuit Sans Fin", "la Forêt Maudite"]
      };

      const choices = endings[genre] || endings["Aventure"];

      const first = firstWords[
        Math.floor(Math.random() * firstWords.length)
      ];

      const ending = choices[
        Math.floor(Math.random() * choices.length)
      ];

      return `${first} ${ending}`;
    },

    generateStoryIdea(genre = "Aventure") {
      const ideas = {
        "Action": "Un jeune combattant découvre un pouvoir mystérieux qui pourrait changer le destin de son royaume.",
        "Aventure": "Un groupe de jeunes explorateurs part à la recherche d'une cité disparue.",
        "Fantastique": "Dans un monde où la magie est interdite, un adolescent découvre qu'il possède un don exceptionnel.",
        "Science-fiction": "Dans le futur, un groupe de voyageurs tente de sauver une planète menacée.",
        "Romance": "Deux personnes que tout oppose apprennent à se connaître malgré les obstacles.",
        "Horreur": "Des événements étranges bouleversent la vie des habitants d'un village isolé."
      };

      return ideas[genre] || ideas["Aventure"];
    },

    generateCharacterIdea() {
      const names = [
        "Akira", "Ren", "Yuki", "Sora",
        "Hiro", "Mika", "Kaito", "Aiko"
      ];

      const personalities = [
        "Courageux et déterminé",
        "Calme et intelligent",
        "Mystérieux et solitaire",
        "Drôle et optimiste",
        "Ambitieux et stratégique"
      ];

      const roles = [
        "Héros principal",
        "Rival",
        "Meilleur ami",
        "Mentor",
        "Antagoniste"
      ];

      return {
        name: names[Math.floor(Math.random() * names.length)],
        personality: personalities[
          Math.floor(Math.random() * personalities.length)
        ],
        role: roles[Math.floor(Math.random() * roles.length)]
      };
    },

    generateUniverseIdea() {
      const universes = [
        "Un royaume fantastique rempli de magie et de créatures anciennes.",
        "Une métropole futuriste dominée par les technologies avancées.",
        "Un monde mystérieux composé de plusieurs royaumes.",
        "Une planète inconnue où vivent différentes civilisations.",
        "Un univers parallèle où les lois de la nature sont différentes."
      ];

      return universes[
        Math.floor(Math.random() * universes.length)
      ];
    }
  };

  window.CreatorTools = CreatorTools;
})();
```

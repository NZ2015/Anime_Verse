```javascript
/* =========================================
   ANIMEVERSE - VALIDATION DES DONNÉES
   Fichier : js/validator.js
========================================= */

(function () {
  "use strict";

  const Validator = {
    required(value, fieldName) {
      if (
        value === undefined ||
        value === null ||
        String(value).trim() === ""
      ) {
        return {
          valid: false,
          message: `${fieldName} est obligatoire.`
        };
      }

      return { valid: true, message: "" };
    },

    minLength(value, minimum, fieldName) {
      if (String(value || "").trim().length < minimum) {
        return {
          valid: false,
          message: `${fieldName} doit contenir au moins ${minimum} caractères.`
        };
      }

      return { valid: true, message: "" };
    },

    maxLength(value, maximum, fieldName) {
      if (String(value || "").length > maximum) {
        return {
          valid: false,
          message: `${fieldName} ne doit pas dépasser ${maximum} caractères.`
        };
      }

      return { valid: true, message: "" };
    },

    positiveNumber(value, fieldName) {
      const number = Number(value);

      if (!Number.isFinite(number) || number <= 0) {
        return {
          valid: false,
          message: `${fieldName} doit être un nombre positif.`
        };
      }

      return { valid: true, message: "" };
    },

    validateProject(project) {
      const checks = [
        this.required(project?.title, "Le titre"),
        this.minLength(project?.title, 2, "Le titre"),
        this.maxLength(project?.title, 100, "Le titre"),
        this.required(project?.genre, "Le genre")
      ];

      return this.combine(checks);
    },

    validateCharacter(character) {
      const checks = [
        this.required(character?.name, "Le nom du personnage"),
        this.required(character?.projectId, "Le projet")
      ];

      return this.combine(checks);
    },

    validateEpisode(episode) {
      const checks = [
        this.required(episode?.title, "Le titre de l'épisode"),
        this.required(episode?.projectId, "Le projet"),
        this.positiveNumber(episode?.number, "Le numéro de l'épisode")
      ];

      return this.combine(checks);
    },

    combine(results) {
      const errors = results
        .filter(result => !result.valid)
        .map(result => result.message);

      return {
        valid: errors.length === 0,
        errors
      };
    }
  };

  window.Validator = Validator;
})();
```

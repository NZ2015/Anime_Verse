```javascript
"use strict";

/* =================================
   ANIMEVERSE - LECTEUR VIDÉO
================================= */

const AnimePlayer = {
  video: null,

  init(videoElementId = "animeVideo") {
    this.video = document.getElementById(videoElementId);

    if (!this.video) {
      console.error("Lecteur vidéo introuvable.");
      return false;
    }

    this.video.addEventListener("ended", () => {
      this.onEnded();
    });

    this.video.addEventListener("error", () => {
      this.notify("Impossible de lire cette vidéo.", "error");
    });

    return true;
  },

  load(videoUrl) {
    if (!this.video) return;

    if (!videoUrl) {
      this.notify("Aucune vidéo disponible.", "error");
      return;
    }

    this.video.src = videoUrl;
    this.video.load();
  },

  play() {
    if (!this.video) return;

    const result = this.video.play();

    if (result && typeof result.catch === "function") {
      result.catch(() => {
        this.notify("La lecture n'a pas pu démarrer.", "error");
      });
    }
  },

  pause() {
    if (this.video) {
      this.video.pause();
    }
  },

  toggle() {
    if (!this.video) return;

    if (this.video.paused) {
      this.play();
    } else {
      this.pause();
    }
  },

  setVolume(value) {
    if (!this.video) return;

    const volume = Math.max(0, Math.min(1, Number(value)));
    this.video.volume = volume;
  },

  seek(seconds) {
    if (!this.video || !Number.isFinite(seconds)) return;

    const duration = this.video.duration || 0;

    this.video.currentTime = Math.max(
      0,
      Math.min(duration, seconds)
    );
  },

  getProgress() {
    if (!this.video || !this.video.duration) {
      return 0;
    }

    return (
      this.video.currentTime / this.video.duration
    ) * 100;
  },

  async fullscreen() {
    if (!this.video) return;

    try {
      if (!document.fullscreenElement) {
        await this.video.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      this.notify("Le plein écran n'est pas disponible.", "error");
    }
  },

  onEnded() {
    document.dispatchEvent(
      new CustomEvent("animeverse:episode-ended")
    );
  },

  notify(message, type = "success") {
    if (typeof window.showNotification === "function") {
      window.showNotification(message, type);
    } else {
      console.log(message);
    }
  }
};

window.AnimePlayer = AnimePlayer;


/* =================================
   EXEMPLE D'INITIALISATION
================================= */

// Pour utiliser le lecteur dans watch.html :
//
// <video id="animeVideo" controls playsinline></video>
//
// Puis dans la page :
//
// AnimePlayer.init();
// AnimePlayer.load("adresse-de-ta-video.mp4");
```

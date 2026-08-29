/* ============================================================
   PERSONALIZACIÓN RÁPIDA
   Cambia solamente los valores de este bloque para cada cliente.
   ============================================================ */
const CONFIG = {
  personOne: "Dana",
  personTwo: "André",
  shortDate: "15 · 03 · 2026",
  togetherSince: "29 de agosto de 2026",

  // FECHA DEL PRÓXIMO ANIVERSARIO: AAAA-MM-DDTHH:MM:SS-05:00
  anniversaryDate: "2026-09-05T00:00:00-05:00",

  // MÚSICA: coloca el MP3 dentro de la carpeta cancion y escribe su ruta.
  // Ejemplo: "cancion/nuestra-cancion.mp3"
  // Déjalo vacío mientras todavía no tengas la canción.

  musicSource: "cancion/cancion1.mp3",
  musicTitle: "Go go dolls",
  musicArtist: "La melodía de nuestra historia",

  // VIDEO: reemplaza este archivo por el video del cliente (máximo 30 segundos).
  videoSource: "video/video1.mp4",

  dedication:
    "Te amo mucho mas que a un nuevo mundo, mas que a un dia perfecto.",
};

document.addEventListener("DOMContentLoaded", () => {
  applyPersonalData();
  startCountdown();
  prepareMusicPlayer();
  prepareVideo();
  prepareRevealAnimations();
  createFloatingDetails();
});

function applyPersonalData() {
  document.querySelectorAll("[data-person-one]").forEach((element) => {
    element.textContent = CONFIG.personOne;
  });
  document.querySelectorAll("[data-person-two]").forEach((element) => {
    element.textContent = CONFIG.personTwo;
  });
  document.querySelectorAll("[data-short-date]").forEach((element) => {
    element.textContent = CONFIG.shortDate;
  });
  document.querySelectorAll("[data-together-since]").forEach((element) => {
    element.textContent = CONFIG.togetherSince;
  });
  document.getElementById("dedication-text").textContent = CONFIG.dedication;
}

function startCountdown() {
  const target = new Date(CONFIG.anniversaryDate).getTime();

  const updateCountdown = () => {
    const difference = Math.max(0, target - Date.now());
    const values = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };

    Object.entries(values).forEach(([id, value]) => {
      document.getElementById(id).textContent = String(value).padStart(2, "0");
    });
  };

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
}

function prepareMusicPlayer() {
  const audio = document.getElementById("love-song");
  const button = document.getElementById("play-button");
  const card = document.getElementById("music-card");
  const subtitle = document.getElementById("music-subtitle");
  const title = document.getElementById("music-title");
  const progress = document.getElementById("music-progress");
  const hasMusic = Boolean(CONFIG.musicSource.trim());

  title.textContent = CONFIG.musicTitle;

  if (!hasMusic) {
    button.disabled = true;
    subtitle.textContent = "Espacio listo para tu archivo MP3";
    return;
  }

  audio.src = CONFIG.musicSource;
  card.classList.remove("music-card-empty");
  button.disabled = false;
  button.setAttribute("aria-label", "Reproducir canción");
  subtitle.textContent = CONFIG.musicArtist;

  button.addEventListener("click", async () => {
    if (audio.paused) {
      await audio.play();
      card.classList.add("is-playing");
      button.setAttribute("aria-label", "Pausar canción");
    } else {
      audio.pause();
      card.classList.remove("is-playing");
      button.setAttribute("aria-label", "Reproducir canción");
    }
  });

  audio.addEventListener("timeupdate", () => {
    const percentage = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    progress.style.width = `${percentage}%`;
  });

  audio.addEventListener("ended", () => {
    card.classList.remove("is-playing");
    progress.style.width = "0%";
    button.setAttribute("aria-label", "Reproducir canción");
  });
}

function prepareVideo() {
  const video = document.getElementById("memory-video");
  const source = video.querySelector("source");
  source.src = CONFIG.videoSource;
  video.load();
}

function prepareRevealAnimations() {
  const elements = document.querySelectorAll("[data-reveal]");

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  elements.forEach((element) => observer.observe(element));
}

function createFloatingDetails() {
  const container = document.getElementById("floating-details");

  for (let index = 0; index < 14; index += 1) {
    const particle = document.createElement("span");
    particle.style.left = `${(index * 37 + 11) % 97}%`;
    particle.style.animationDelay = `${(index % 7) * -2.2}s`;
    particle.style.animationDuration = `${12 + (index % 5) * 2}s`;
    particle.style.width = `${8 + (index % 4) * 3}px`;
    particle.style.height = particle.style.width;
    container.appendChild(particle);
  }
}

/* Music pill. Tries to play as soon as the page loads. Most browsers block sound
   until the visitor interacts, so it then starts on the first tap, click or key. */
window.initMusic = function () {
  "use strict";
  const pill = document.querySelector(".music");
  const button = document.getElementById("music-toggle");
  const audio = document.getElementById("music-audio");
  const title = document.getElementById("music-title");
  const status = document.getElementById("music-status");
  const music = window.Site.data.music || {};

  function setPlaying(playing) {
    pill.classList.toggle("is-playing", playing);
    button.setAttribute("aria-pressed", String(playing));
    button.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  }

  function unavailable() {
    setPlaying(false);
    title.textContent = "Music coming soon";
    status.textContent = "The music track is not available yet.";
  }

  audio.addEventListener("play", () => setPlaying(true));
  audio.addEventListener("pause", () => setPlaying(false));
  audio.addEventListener("error", () => {
    // Keep the title until someone presses play.
    if (button.dataset.pressed) unavailable();
  });

    const events = ["click", "touchend", "keydown"];
  function stopWaiting() {
    events.forEach((type) => document.removeEventListener(type, onFirstAction, true));
  }
  function onFirstAction(e) {
    if (button.contains(e.target)) return;   // the button handles itself
    audio.play().then(stopWaiting).catch(() => {});
  }
  audio.addEventListener("playing", stopWaiting);

  if (music.file) {
    audio.preload = "auto";
    audio.src = music.file;
    events.forEach((type) => document.addEventListener(type, onFirstAction, true));
    const auto = audio.play();               // works only if the browser allows it
    if (auto) auto.catch(() => {});
  }

  button.addEventListener("click", () => {
    button.dataset.pressed = "true";
    stopWaiting();                           // the visitor is now in control
    if (!audio.paused) { audio.pause(); return; }
    if (audio.error || !music.file) { unavailable(); return; }
    const attempt = audio.play();
    if (attempt) attempt.catch(() => { if (audio.error) unavailable(); else setPlaying(false); });
  });
};

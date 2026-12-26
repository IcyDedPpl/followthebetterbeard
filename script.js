(() => {
  const video = document.getElementById("video");
  const replay = document.getElementById("replay");
  const toggle = document.getElementById("toggle");
  const label = document.getElementById("toggle-label");
  const playIcon = document.getElementById("play-icon");
  const pauseIcon = document.getElementById("pause-icon");

  video.defaultMuted = true;
  video.muted = true;

  function sync() {
    const paused = video.paused || video.ended;
    label.textContent = paused ? "Play" : "Pause";
    toggle.setAttribute("aria-label", paused ? "Play video" : "Pause video");
    playIcon.toggleAttribute("hidden", !paused);
    pauseIcon.toggleAttribute("hidden", paused);
  }

  function play() {
    const promise = video.play();
    if (promise) promise.catch(sync);
  }

  function togglePlayback() {
    if (video.paused || video.ended) play();
    else video.pause();
    sync();
  }

  ["play", "playing", "pause", "ended"].forEach(event => video.addEventListener(event, sync));
  toggle.addEventListener("click", togglePlayback);
  video.addEventListener("click", togglePlayback);
  video.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      togglePlayback();
    }
  });
  replay.addEventListener("click", () => {
    video.currentTime = 0;
    play();
  });

  sync();
  if (video.paused) play();
})();

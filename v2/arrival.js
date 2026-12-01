// The first wood tap is at 420 ms. Twelve sixteenth notes seat the windows.
window.BobArrival = (() => {
  const building = document.getElementById('b');
  const button = document.getElementById('building-music');
  const label = button.querySelector('.music-label');
  const music = document.getElementById('room-waltz');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let generation = 0;
  let replayOnPlay = false;

  function settle() {
    generation++;
    building.classList.remove('waiting-for-prints', 'assembling');
  }

  function drop() {
    settle();
    if (reduced.matches || building.inert || document.hidden) return;
    // Restart from the first note when a visitor plays the score.
    void building.offsetWidth;
    building.classList.add('assembling');
  }

  async function firstVisit(atlasUrl) {
    if (reduced.matches) return;
    const ticket = ++generation;
    building.classList.add('waiting-for-prints');
    const atlas = new Image();
    atlas.src = atlasUrl;
    const artwork = [atlas, ...building.querySelectorAll('img')];
    let deadline;
    try {
      const decoded = await Promise.race([
        Promise.all(artwork.map(image => image.decode())).then(() => true),
        new Promise(resolve => { deadline = setTimeout(resolve, 1100, false); }),
      ]);
      if (ticket !== generation) return;
      if (decoded) drop();
      else settle();
    } catch {
      if (ticket === generation) settle();
    } finally {
      clearTimeout(deadline);
    }
  }

  function quiet() {
    replayOnPlay = false;
    music.pause();
    label.textContent = 'Play music';
  }

  button.hidden = false;
  button.addEventListener('click', () => {
    if (!music.paused || replayOnPlay) {
      BobScore.prefer(false);
      quiet();
      return;
    }
    replayOnPlay = true;
    music.currentTime = 0;
    music.play().catch(error => {
      if (error.name !== 'AbortError') {
        quiet();
        label.textContent = 'Retry music';
      }
    });
  });
  music.addEventListener('playing', () => {
    label.textContent = 'Stop music';
    if (replayOnPlay) { BobScore.prefer(true); drop(); }
    replayOnPlay = false;
  });
  music.addEventListener('ended', quiet);
  music.addEventListener('pause', () => { label.textContent = 'Play music'; });
  building.addEventListener('animationend', event => {
    if (event.animationName === 'drop-print' && event.target.hasAttribute('data-last')) settle();
  });
  building.addEventListener('pointerdown', event => {
    // Keep a tap on a moving window addressed to that same room as it settles.
    const door = event.target.closest('.cell');
    if (door && building.classList.contains('assembling')) door.setPointerCapture(event.pointerId);
    settle();
  });
  building.addEventListener('focusin', settle);
  reduced.addEventListener('change', settle);
  window.addEventListener('pagehide', quiet);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { quiet(); settle(); }
  });

  return { firstVisit, settle, quiet };
})();

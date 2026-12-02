// Paper windows settle in twelve steps, bottom floor first.
window.BobArrival = (() => {
  const building = document.getElementById('b');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let generation = 0, syncFrame;

  function settle() {
    generation++;
    if (syncFrame !== undefined) cancelAnimationFrame(syncFrame);
    syncFrame = undefined;
    building.classList.remove('waiting-for-prints', 'assembling');
  }

  function drop(audio) {
    settle();
    if (reduced.matches || building.inert || document.hidden) return;
    void building.offsetWidth;
    building.classList.add('assembling');
    if (!audio || !building.getAnimations) return;
    const drops = building.getAnimations({subtree:true}).filter(item => item.animationName === 'drop-print');
    if (!drops.length) return;
    const end = Math.max(...drops.map(item => item.effect.getComputedTiming().endTime));
    for (const item of drops) item.pause();
    // Follow the media clock, including on a slow first paint.
    function sync() {
      syncFrame = undefined;
      if (audio.paused) {
        for (const item of drops) item.play();
        return;
      }
      const at = audio.currentTime * 1000;
      if (at >= end) { settle(); return; }
      for (const item of drops) item.currentTime = at;
      syncFrame = requestAnimationFrame(sync);
    }
    sync();
  }

  async function firstVisit(atlasUrl) {
    if (reduced.matches) { BobScore.playEntrance(); return; }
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
      if (!decoded) { settle(); BobScore.playEntrance(); return; }

      // The first sound in the cue lands at 77% of the 545 ms CSS drop.
      // Show the building promptly while media buffers or awaits a gesture.
      clearTimeout(deadline);
      const soundStarted = await Promise.race([
        BobScore.playEntrance(drop),
        new Promise(resolve => { deadline = setTimeout(resolve, 320, false); }),
      ]);
      if (!soundStarted && ticket === generation) drop();
    } catch {
      if (ticket === generation) { settle(); BobScore.playEntrance(); }
    } finally {
      clearTimeout(deadline);
    }
  }

  function settleOnInput() {
    const waiting = building.classList.contains('waiting-for-prints');
    settle();
    if (waiting) BobScore.playEntrance();
  }

  building.addEventListener('animationend', event => {
    if (event.animationName === 'drop-print' && event.target.hasAttribute('data-last')) settle();
  });
  building.addEventListener('pointerdown', event => {
    // Keep a tap on a moving window addressed to that same room as it settles.
    const door = event.target.closest('.cell');
    if (door && building.classList.contains('assembling')) door.setPointerCapture(event.pointerId);
    settleOnInput();
  });
  building.addEventListener('focusin', settleOnInput);
  reduced.addEventListener('change', settle);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) settleOnInput();
  });

  return { firstVisit, settle };
})();

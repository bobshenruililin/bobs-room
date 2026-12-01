// Paper windows settle in twelve steps, bottom floor first.
window.BobArrival = (() => {
  const building = document.getElementById('b');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let generation = 0;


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
      if (decoded) drop();
      else settle();
      BobScore.playEntrance();
    } catch {
      if (ticket === generation) { settle(); BobScore.playEntrance(); }
    } finally {
      clearTimeout(deadline);
    }
  }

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
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) settle();
  });

  return { firstVisit, settle, drop };
})();

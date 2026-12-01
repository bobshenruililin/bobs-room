// A room gets one short arrangement. Start downloading it only when sound is wanted.
window.BobScore = (() => {
  const root = new URL('music/rooms/', document.currentScript.src);
  const button = document.querySelector('[data-scene-music]');
  const audio = new Audio();
  audio.preload = 'none';
  let room = '', wanted = false, pending = false, turn = 0;
  try { wanted = sessionStorage.getItem('room-score-enabled') === 'yes'; } catch {}

  function prefer(on) {
    wanted = on;
    try { sessionStorage.setItem('room-score-enabled', on ? 'yes' : 'no'); } catch {}
  }
  function update() {
    button.textContent = pending || !audio.paused ? 'Stop music' : 'Play music';
  }
  function stop() {
    turn++;
    pending = false;
    audio.pause();
    update();
  }
  function play(at = 0) {
    if (!room || document.hidden) return;
    const request = ++turn;
    const url = new URL(room + '.mp3', root).href;
    if (audio.src !== url) audio.src = url;
    audio.currentTime = at;
    pending = true;
    update();
    audio.play().catch(() => {}).finally(() => {
      if (request === turn) { pending = false; update(); }
    });
  }
  function select(id, resume) {
    stop();
    room = id;
    button.hidden = false;
    if (wanted && (!resume || resume.playing)) play(resume?.at || 0);
  }
  function leave() {
    stop();
    room = '';
    button.hidden = true;
  }
  // Roof and gallery have their own visitor pages. Carry the last notes across
  // that navigation instead of playing their opening bars twice.
  function handoff() {
    try {
      sessionStorage.setItem('room-score-cut', JSON.stringify({
        room, at:audio.currentTime, playing:!audio.paused || pending, stamp:Date.now(),
      }));
    } catch {}
  }
  button.addEventListener('click', () => {
    if (pending || !audio.paused) { prefer(false); stop(); }
    else { prefer(true); play(); }
  });
  audio.addEventListener('pause', update);
  audio.addEventListener('ended', update);
  window.addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });

  const leaf = document.body.dataset.scene;
  if (leaf) {
    let resume;
    try {
      const cut = JSON.parse(sessionStorage.getItem('room-score-cut'));
      sessionStorage.removeItem('room-score-cut');
      if (cut?.room === leaf && Date.now()-cut.stamp < 15000) resume = cut;
    } catch {}
    select(leaf, resume);
  }
  return { select, leave, prefer, handoff };
})();

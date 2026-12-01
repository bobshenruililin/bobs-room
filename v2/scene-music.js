// One player follows the visitor. The mute switch controls the preference,
// including the silence between two cues.
window.BobScore = (() => {
  const root = new URL('music/', document.currentScript.src);
  const audio = document.getElementById('room-waltz') || new Audio();
  const controls = [...document.querySelectorAll('[data-music-for]')];
  const key = 'bobs-room-sound';
  audio.preload = 'none';
  let room = document.body.dataset.scene || 'building';
  let enabled = true, pending = false, blocked = false, played = false, generation = 0;
  let tail;
  try {
    const saved = localStorage.getItem(key);
    enabled = saved === null ? sessionStorage.getItem('room-score-enabled') !== 'no' : saved === 'on';
  } catch { /* The switch still works for this page when storage is unavailable. */ }

  function update() {
    for (const group of controls) {
      const building = group.dataset.musicFor === 'building';
      group.hidden = !room || building !== (room === 'building');
      const toggle = group.querySelector('[data-sound]');
      toggle.textContent = enabled ? 'Sound on' : 'Sound off';
      toggle.setAttribute('aria-pressed', String(enabled));
      const replay = group.querySelector('[data-replay-music]');
      const prompt = enabled && blocked;
      replay.textContent = prompt ? 'Play music' : '↻';
      const action = prompt ? 'Play music' : building ? 'Replay entrance' : 'Replay scene music';
      replay.setAttribute('aria-label', action);
      replay.title = action;
      replay.hidden = !building && (!enabled || pending || !audio.paused);
    }
  }
  function stop() {
    generation++;
    clearTimeout(tail);
    pending = false;
    audio.pause();
    update();
  }
  function play(at = 0) {
    if (!room || !enabled || document.hidden) return;
    clearTimeout(tail);
    const ticket = ++generation;
    const file = room === 'building' ? 'room-waltz.mp3' : 'rooms/' + room + '.mp3';
    const url = new URL(file, root).href;
    if (audio.src !== url) audio.src = url;
    audio.currentTime = at;
    blocked = false;
    pending = true;
    update();
    audio.play().then(() => {
      if (ticket === generation) played = true;
    }).catch(error => {
      if (ticket === generation && error.name !== 'AbortError') blocked = true;
    }).finally(() => {
      if (ticket === generation) { pending = false; update(); }
    });
  }
  function replay() {
    if (room === 'building') window.BobArrival?.drop();
    play();
  }
  for (const group of controls) {
    group.querySelector('[data-sound]').addEventListener('click', () => {
      enabled = !enabled;
      try { localStorage.setItem(key, enabled ? 'on' : 'off'); } catch {}
      if (enabled) replay();
      else stop();
    });
    group.querySelector('[data-replay-music]').addEventListener('click', replay);
  }
  function select(id, resume) {
    stop();
    room = id;
    blocked = played = false;
    update();
    if (enabled && (!resume || resume.playing)) play(resume?.at || 0);
  }
  function leave() { select('', {playing:false}); }

  // If audio arrived much later than the film, give it only a short tail over
  // the photo. A manual replay on the photo starts a fresh, complete cue.
  function finishFilm() {
    if (pending) stop();
    else if (!audio.paused && audio.duration - audio.currentTime > .55) tail = setTimeout(stop, 480);
  }
  function handoff() {
    try {
      sessionStorage.setItem('room-score-cut', JSON.stringify({
        room, at:audio.currentTime, stamp:Date.now(),
        playing:played && !audio.paused && audio.duration-audio.currentTime <= .55,
      }));
    } catch {}
  }

  audio.addEventListener('pause', update);
  audio.addEventListener('ended', update);
  window.addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  window.addEventListener('storage', event => {
    if (event.key !== key) return;
    enabled = event.newValue !== 'off';
    if (!enabled) stop();
    else update();
  });
  window.addEventListener('pageshow', () => {
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null) enabled = saved === 'on';
    } catch {}
    if (!enabled) stop();
    else update();
  });

  if (document.body.dataset.scene) {
    let resume;
    try {
      const cut = JSON.parse(sessionStorage.getItem('room-score-cut'));
      sessionStorage.removeItem('room-score-cut');
      if (cut?.room === room && Date.now()-cut.stamp < 15000) resume = cut;
    } catch {}
    select(room, resume);
  } else update();

  return { select, leave, stop, handoff, finishFilm, isEnabled: () => enabled, playEntrance() { if (room === 'building') play(); } };
})();

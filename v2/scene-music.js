// One player follows the visitor. The mute switch controls the preference,
// including the silence between two cues.
window.BobScore = (() => {
  const root = new URL('music/', document.currentScript.src);
  const audio = document.getElementById('room-waltz') || new Audio();
  const controls = [...document.querySelectorAll('[data-music-for]')];
  const key = 'bobs-room-sound';
  audio.preload = 'none';
  let room = document.body.dataset.scene || 'building';
  let preference = null, enabled = false, pending = false, blocked = false, played = false, generation = 0;
  let tail, startDrops;
  try {
    preference = localStorage.getItem(key);
    enabled = preference === 'on';
  } catch { /* The switch still works for this page when storage is unavailable. */ }

  function update() {
    for (const group of controls) {
      const building = group.dataset.musicFor === 'building';
      group.hidden = !room || building !== (room === 'building');
      const toggle = group.querySelector('[data-sound]');
      toggle.textContent = enabled && !blocked ? 'Sound off' : 'Sound on';
    }
  }
  function stop() {
    generation++;
    clearTimeout(tail);
    pending = blocked = false;
    audio.pause();
    update();
  }
  function play(at = 0) {
    if (!room || !enabled) return Promise.resolve(false);
    if (document.hidden) {
      blocked = true;
      update();
      return Promise.resolve(false);
    }
    clearTimeout(tail);
    const ticket = ++generation;
    const entrance = room === 'building';
    const file = entrance ? (startDrops ? 'room-arrival.mp3' : 'room-waltz.mp3') : 'rooms/' + room + '.mp3';
    const url = new URL(file, root).href;
    if (audio.src !== url) audio.src = url;
    audio.currentTime = at;
    blocked = false;
    pending = true;
    update();
    return audio.play().then(() => {
      if (ticket !== generation) return false;
      played = true;
      if (entrance) startDrops?.(audio);
      return true;
    }).catch(error => {
      if (ticket === generation && error.name === 'NotAllowedError') blocked = true;
      return false;
    }).finally(() => {
      if (ticket === generation) { pending = false; update(); }
    });
  }
  function setEnabled(value) {
    if (enabled === value) return;
    enabled = value;
    if (!enabled) stop();
    else update();
    window.dispatchEvent(new Event('bob-sound-change'));
  }
  function retry() {
    if (blocked) play(room === 'building' && startDrops ? 0 : audio.currentTime);
  }
  function gesture() {
    if (enabled || preference !== null) return false;
    setEnabled(true);
    return true;
  }
  document.addEventListener('click', event => {
    if (event.isTrusted && event.target.closest?.('a,button') && !event.target.closest('[data-sound]')) {
      if (gesture()) play();
    }
    retry();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') retry();
  });
  for (const group of controls) {
    group.querySelector('[data-sound]').addEventListener('click', () => {
      if (enabled && blocked) { retry(); return; }
      setEnabled(!enabled);
      preference = enabled ? 'on' : 'off';
      try { localStorage.setItem(key, preference); } catch {}
      if (enabled) play();
    });
  }
  function select(id, resume) {
    stop();
    room = id;
    startDrops = null;
    played = false;
    update();
    if (enabled && (!resume || resume.playing)) play(resume?.at || 0);
  }
  function leave() { select('', {playing:false}); }

  // If audio arrived much later than the film, give it only a short tail over
  // the photo. The preference stays available after the cue ends.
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
  function pauseWhileHidden() {
    const shouldRetry = enabled && (blocked || pending || !audio.paused);
    stop();
    blocked = shouldRetry;
    update();
  }
  window.addEventListener('pagehide', pauseWhileHidden);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseWhileHidden();
    else retry();
  });
  window.addEventListener('storage', event => {
    if (event.key !== key) return;
    preference = event.newValue;
    setEnabled(preference === 'on');
  });
  window.addEventListener('pageshow', event => {
    try {
      const saved = localStorage.getItem(key);
      if (saved !== preference) {
        preference = saved;
        setEnabled(preference === 'on');
      }
    } catch {}
    if (event.persisted) retry();
    update();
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

  function playEntrance(onStart) {
    if (room !== 'building' || !enabled) return Promise.resolve(false);
    startDrops = onStart;
    return play();
  }

  return { select, leave, stop, handoff, finishFilm, gesture, isEnabled: () => enabled, playEntrance };
})();

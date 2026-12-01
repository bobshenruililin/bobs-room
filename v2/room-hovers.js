// Only the room the visitor is reading gets a film. The rest of the building stays still.
window.BobHovers = (() => {
  const building = document.getElementById('b');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let owner, player, timer;

  function stop() {
    clearTimeout(timer);
    if (owner?.dataset.room === 'Gallery') {
      owner.style.removeProperty('--gallery-lean');
      owner.style.removeProperty('--gallery-reach');
    }
    owner = null;
    if (player) {
      player.pause();
      player.remove();
      player.removeAttribute('src');
      player.load();
      player = null;
    }
  }

  function visit(cell) {
    if (owner === cell) return;
    stop();
    if (!cell || reduced.matches || navigator.connection?.saveData || document.body.classList.contains('open')) return;
    owner = cell;
    if (cell.dataset.room === 'Gallery') {
      cell.style.setProperty('--gallery-lean', '1.6deg');
      cell.style.setProperty('--gallery-reach', '1px');
      return;
    }
    timer = setTimeout(() => {
      if (!cell.isConnected) return stop();
      const id = BobFilms.idFor(cell.dataset.room);
      const video = document.createElement('video');
      player = video;
      video.className = 'room-gesture';
      video.setAttribute('aria-hidden', 'true');
      video.muted = true;
      video.playsInline = true;
      video.src = '../round6/hover/' + id + '.mp4';
      video.addEventListener('playing', () => video.classList.add('visible'), { once: true });
      cell.querySelector('.room-art').append(video);
      video.play().catch(() => { if (player === video) stop(); });
    }, 130);
  }

  building.addEventListener('pointerover', event => {
    if (event.pointerType !== 'touch') visit(event.target.closest('.cell'));
  });
  building.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || owner?.dataset.room !== 'Gallery') return;
    const box = owner.getBoundingClientRect();
    const side = (event.clientX - box.left) / box.width * 2 - 1;
    owner.style.setProperty('--gallery-lean', (side * 2.2).toFixed(2) + 'deg');
    owner.style.setProperty('--gallery-reach', (side * 1.6).toFixed(2) + 'px');
  });
  building.addEventListener('pointerout', event => {
    if (owner && !owner.contains(event.relatedTarget)) stop();
  });
  building.addEventListener('focusin', event => {
    if (event.target.matches('.cell:focus-visible')) visit(event.target);
  });
  building.addEventListener('focusout', stop);
  reduced.addEventListener('change', stop);
  window.addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  return { stop };
})();

// The public visit makes one uninterrupted cut. The original interactive takes live in review mode.
window.BobDoor = (() => {
  function play(id, finish) {
    const video = document.getElementById('fv');
    const skip = document.getElementById('fskip');
    const shape = innerWidth < innerHeight ? 'phone' : 'wide';
    const gallery = id === 'gallery';
    const roof = id === 'roof';
    const base = roof ? '../round4/films/roof/' : gallery ? '../round7/gallery/' : '../round7/doors/' + id + '/';
    const screenPixels = Math.min(innerWidth, innerHeight) * devicePixelRatio;
    const highDefinition = gallery && screenPixels > 1200 && !navigator.connection?.saveData;
    const sources = roof ? [shape + '-a.mp4'] : highDefinition ? [shape + '-4k.mp4', shape + '.mp4'] : [shape + '.mp4'];
    const controller = new AbortController();
    const options = { signal: controller.signal };
    let timer, finished = false, attempt = 0;
    function arrive() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      controller.abort();
      video.pause();
      skip.hidden = true;
      finish();
    }

    // Slow media must never hold the destination hostage. Extend the deadline only once playback starts.
    function deadline(ms) {
      clearTimeout(timer);
      timer = setTimeout(arrive, ms);
    }

    function nextSource() {
      if (finished) return;
      const source = sources.shift();
      if (!source) { arrive(); return; }
      const current = ++attempt;
      video.src = base + source;
      video.play().catch(error => {
        if (finished || current !== attempt || error.name === 'AbortError') return;
        if (error.name === 'NotAllowedError') arrive();
        else nextSource();
      });
    }

    video.muted = true;
    video.playsInline = true;
    video.playbackRate = 1;
    video.hidden = false;
    video.style.display = 'block';
    video.poster = base + shape + (roof ? '-start.jpg' : gallery ? '-start.webp' : '.jpg');
    skip.hidden = false;
    skip.textContent = roof ? 'Skip to contacts' : 'Skip film →';
    skip.addEventListener('click', arrive, options);
    video.addEventListener('ended', arrive, options);
    video.addEventListener('error', nextSource, options);
    video.addEventListener('playing', () => deadline(roof ? 6800 : 4500), { ...options, once: true });
    BobFilms.motion.addEventListener('change', event => { if (event.matches) arrive(); }, options);
    deadline(2200);
    nextSource();
    return {
      stop() {
        finished = true;
        clearTimeout(timer);
        controller.abort();
        video.pause();
        video.removeAttribute('src');
        video.removeAttribute('poster');
        video.load();
        video.hidden = true;
        video.style.display = 'none';
        skip.hidden = true;
        skip.textContent = 'See photo';
      }
    };
  }
  return { play };
})();

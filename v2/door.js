// The public visit makes one uninterrupted cut. The original interactive takes live in review mode.
window.BobDoor = (() => {
  function play(id, finish) {
    const video = document.getElementById('fv');
    const skip = document.getElementById('fskip');
    const shape = innerWidth < innerHeight ? 'phone' : 'wide';
    const gallery = id === 'gallery';
    const base = gallery ? '../round7/gallery/' : '../round7/doors/' + id + '/';
    const screenPixels = Math.min(innerWidth, innerHeight) * devicePixelRatio;
    const highDefinition = gallery && screenPixels > 1200 && !navigator.connection?.saveData;
    const sources = highDefinition ? [shape + '-4k.mp4', shape + '.mp4'] : [shape + '.mp4'];
    const controller = new AbortController();
    const options = { signal: controller.signal };
    let timer, finished = false, attempt = 0;
    const print = id === 'darkroom' ? document.getElementById('dark-print') : null;
    const photo = print?.querySelector('img');
    if (photo) {
      photo.sizes = '(orientation: portrait) 90vw, 65vh';
      photo.srcset = 'frames/screen/34.jpg 810w, frames/34.jpg 1800w, frames/detail/34.jpg 3072w';
      photo.src = 'frames/34.jpg';
    }

    function arrive() {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      controller.abort();
      video.pause();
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

    function endFilm() {
      if (!photo?.complete || !photo.naturalWidth) { arrive(); return; }
      video.hidden = true;
      video.style.display = 'none';
      print.hidden = false;
      skip.textContent = 'Open notebook →';
      deadline(3000);
    }

    video.muted = true;
    video.playsInline = true;
    video.playbackRate = 1;
    video.hidden = false;
    video.style.display = 'block';
    video.poster = base + shape + (gallery ? '-start.webp' : '.jpg');
    skip.hidden = false;
    skip.textContent = 'Skip film →';
    skip.addEventListener('click', arrive, options);
    video.addEventListener('ended', endFilm, options);
    video.addEventListener('error', nextSource, options);
    video.addEventListener('playing', () => deadline(4500), { ...options, once: true });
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
        if (print) print.hidden = true;
        skip.hidden = true;
        skip.textContent = 'See photo';
      }
    };
  }
  return { play };
})();

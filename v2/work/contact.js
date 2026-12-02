// The email and international mobile are the contacts on Bob's published CV.
(() => {
  const trigger = document.querySelector('[data-contact]');
  if (!trigger || typeof HTMLDialogElement === 'undefined') return;

  const sheet = document.createElement('dialog');
  sheet.id = 'bob-contact';
  sheet.setAttribute('aria-labelledby', 'bob-contact-title');
  sheet.innerHTML = `
    <header>
      <h2 id="bob-contact-title">Say hello</h2>
      <button type="button" class="contact-close" aria-label="Close contact options">×</button>
    </header>
    <ul>
      <li><a data-email><span>Email</span><small></small></a></li>
      <li><a href="https://wa.me/85255736530"><span>WhatsApp</span><small>+852 5573 6530</small></a></li>
      <li><a href="https://www.instagram.com/bob_shen_ruililin/"><span>Instagram</span><small>@bob_shen_ruililin</small></a></li>
    </ul>`;
  const email = sheet.querySelector('[data-email]');
  email.href = trigger.href;
  email.querySelector('small').textContent = decodeURIComponent(email.href.slice('mailto:'.length));
  document.body.append(sheet);

  trigger.setAttribute('role', 'button');
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-controls', sheet.id);
  trigger.setAttribute('aria-expanded', 'false');
  let interruptedFilm;

  let returnFocus = trigger;
  function open({ title = 'Say hello', href = trigger.href, returnFocus: opener = trigger } = {}) {
    if (sheet.open) return;
    returnFocus = opener;
    sheet.querySelector('h2').textContent = title;
    email.href = href;
    sheet.showModal();
    trigger.setAttribute('aria-expanded', 'true');
    const video = document.querySelector('#full.projecting video');
    if (video && !video.paused && !video.ended) {
      interruptedFilm = { video, src: video.currentSrc };
      video.pause();
    }
  }
  window.BobContact = {
    open,
    copyMethods() {
      const methods = sheet.querySelector('ul').cloneNode(true);
      methods.querySelector('[data-email]').href = trigger.href;
      return methods;
    }
  };
  trigger.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    open();
  });
  trigger.addEventListener('keydown', event => {
    if (event.key === ' ') { event.preventDefault(); trigger.click(); }
  });
  // Keep Escape and the gallery's arrow keys inside this topmost dialog.
  sheet.addEventListener('keydown', event => event.stopPropagation());
  sheet.querySelector('button').addEventListener('click', () => sheet.close());
  sheet.addEventListener('click', event => {
    if (event.target !== sheet) return;
    const box = sheet.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) sheet.close();
  });
  sheet.addEventListener('close', () => {
    trigger.setAttribute('aria-expanded', 'false');
    (returnFocus?.isConnected ? returnFocus : trigger).focus({ preventScroll: true });
    if (interruptedFilm) {
      const { video, src } = interruptedFilm;
      interruptedFilm = undefined;
      if (video.currentSrc === src && video.closest('.projecting') && !video.ended) video.play().catch(() => {});
    }
  });
})();

import {drawTravelMap, loadMap, MAP_DESCRIPTION, TRAVELS} from '../../travel.mjs';

const frames = new URL('../../docs/redesign/ideation/round3/frames/', import.meta.url);
const museum = [
  ['Open palms', new URL('03.jpg', frames), 'Bob opens his palms beneath a marble figure’s outstretched hands.'],
  ['The offering', new URL('64.jpg', frames), 'Bob reaches toward the raised hand of a marble group.'],
  ['A hand for the angel', new URL('69.jpg', frames), 'Bob extends a hand toward a dish held by a sculpted angel.'],
  ['Ready for the catch', new URL('65.jpg', frames), 'Bob’s lifted hands meet the downward arc of the discus thrower.'],
  ['A question of scale', new URL('../lab/media/81.webp', import.meta.url), 'Bob lines up his hands with a towering black form.'],
  ['One seat left', new URL('../lab/media/70.webp', import.meta.url), 'Three chairs line up across a photograph and the room.']
];

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function print({src, alt, caption}) {
  const figure = element('figure', 'reveal-print');
  const image = new Image();
  image.decoding = 'async';
  image.src = src;
  image.alt = alt;
  figure.append(image);
  if (caption) figure.append(element('figcaption', '', caption));
  return figure;
}

function album(body) {
  body.append(element('h3', 'reveal-heading', 'Answer the museum'));
  const orbit = element('div', 'reveal-orbit');
  const selected = print({src:museum[0][1], alt:museum[0][2], caption:museum[0][0]});
  selected.classList.add('reveal-selected');
  selected.querySelector('figcaption').setAttribute('aria-live', 'polite');
  orbit.append(selected);
  const spots = [[24,15,-10],[76,15,8],[88,49,11],[76,83,-7],[24,83,8],[12,49,-9]];
  const buttons = museum.map(([title, src], index) => {
    const button = element('button', 'reveal-thumbnail');
    button.type = 'button';
    button.setAttribute('aria-label', title);
    const [x,y,angle] = spots[index];
    button.style.setProperty('--x', x+'%');
    button.style.setProperty('--y', y+'%');
    button.style.setProperty('--angle', angle+'deg');
    const image = new Image();
    image.src = src;
    image.alt = '';
    button.append(image);
    button.onclick = () => choose(index);
    button.onkeydown = event => {
      const step = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-1, ArrowDown:1}[event.key];
      if (!step) return;
      event.preventDefault();
      const next = (index + step + museum.length) % museum.length;
      choose(next);
      buttons[next].focus();
    };
    orbit.append(button);
    return button;
  });
  function choose(index) {
    const [title, src, alt] = museum[index];
    const image = selected.querySelector('img');
    image.src = src;
    image.alt = alt;
    selected.querySelector('figcaption').textContent = title;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i===index)));
  }
  choose(0);
  body.append(orbit);
}

function atlas(body) {
  body.append(element('h3', 'reveal-heading', 'Places I’ve been'));
  const map = element('canvas', 'reveal-map');
  map.setAttribute('role', 'img');
  map.setAttribute('aria-label', MAP_DESCRIPTION);
  const status = element('p', 'reveal-map-status', 'Unfolding the atlas…');
  status.setAttribute('role', 'status');
  const key = element('p', 'reveal-map-key', 'Gold marks places I’ve been.');
  const places = element('p', 'reveal-map-places', TRAVELS.map(([,name])=>name).join(' · '));
  const source = element('a', 'reveal-attribution', 'Map geography by Natural Earth');
  source.href = 'https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/';
  source.target = '_blank';
  source.rel = 'noopener';
  body.append(map, status, key, places, source);
  loadMap().then(data => {
    if (!map.isConnected) return;
    drawTravelMap(map, data);
    status.hidden = true;
  }).catch(() => {
    if (status.isConnected) status.textContent = 'The map couldn’t load. The full list is below.';
  });
}

export function mountReveals(view) {
  const panel = view.querySelector('#theatre-reveal');
  const body = panel.querySelector('.reveal-content');
  const dismiss = panel.querySelector('.reveal-close');
  const narrow = matchMedia('(max-width: 790px), (max-aspect-ratio: 1/1)');
  let source;

  function hide(restoreFocus = true) {
    if (!panel.open) return;
    const previous = source;
    source = null;
    panel.close();
    body.replaceChildren();
    previous?.setAttribute('aria-expanded','false');
    if (restoreFocus) previous?.focus({preventScroll:true});
  }

  function show(action, trigger, href) {
    const toggling = panel.open && source===trigger;
    hide(false);
    if (toggling) {
      trigger.focus({preventScroll:true});
      return;
    }
    const type = action.wide ? 'wide' : action.type;
    panel.dataset.kind = type;
    panel.setAttribute('aria-label', {album:'Museum photographs',atlas:'Travel atlas'}[type] || action.caption || 'Photograph');
    if (type==='album') album(body);
    else if (type==='atlas') atlas(body);
    else {
      body.append(print(action));
      if (action.linkLabel) {
        const link = element('a', 'reveal-link', action.linkLabel+' ↗');
        link.href = href;
        link.addEventListener('click', () => window.BobScore?.stop());
        body.append(link);
      }
    }
    source = trigger;
    source?.setAttribute('aria-expanded','true');
    if (type==='print' && !narrow.matches) panel.show();
    else panel.showModal();
    dismiss.focus({preventScroll:true});
  }

  dismiss.onclick = () => hide();
  panel.addEventListener('cancel', event => {
    event.preventDefault();
    event.stopPropagation();
    hide();
  });
  panel.addEventListener('click', event => {
    if (event.target===panel && panel.matches(':modal')) hide();
  });
  return {show, hide, open:()=>panel.open};
}

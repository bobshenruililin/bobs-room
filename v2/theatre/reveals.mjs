import {drawTravelMap, loadMap, MAP_DESCRIPTION, TRAVELS} from '../../travel.mjs';

import {museum} from './museum.mjs';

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

function lens({src, alt, paper}) {
  const figure=element('figure','turn-lens');
  const screen=element('div','turn-lens-screen');
  const illustration=new Image();
  illustration.src=paper;
  illustration.alt='Cut-paper Bob lifting a log.';
  illustration.className='turn-lens-paper';
  const photograph=new Image();
  photograph.src=src;
  photograph.alt=alt;
  photograph.className='turn-lens-source';
  const caption=element('figcaption');
  caption.append(element('p','', 'Move the lens to reveal the original photograph.'));
  const toggle=element('button','turn-text-link','Show the entire photo');
  toggle.type='button';
  toggle.setAttribute('aria-pressed','false');
  caption.append(toggle);
  screen.tabIndex=0;
  screen.setAttribute('aria-label','Photo lens. Use the arrow keys to look around.');
  screen.append(illustration,photograph);
  let x=.51, y=.47;
  function move(nextX,nextY) {
    x=Math.max(0,Math.min(1,nextX));
    y=Math.max(0,Math.min(1,nextY));
    screen.style.setProperty('--lens-x',`${x*100}%`);
    screen.style.setProperty('--lens-y',`${y*100}%`);
  }
  function follow(event) {
    const bounds=screen.getBoundingClientRect();
    screen.setAttribute('data-looking','');
    move((event.clientX-bounds.left)/bounds.width,(event.clientY-bounds.top)/bounds.height);
  }
  screen.onpointerdown=event=>{
    screen.setPointerCapture(event.pointerId);
    follow(event);
  };
  screen.onpointermove=follow;
  screen.onpointerleave=()=>screen.removeAttribute('data-looking');
  screen.onkeydown=event=>{
    const step={ArrowLeft:[-.10,0],ArrowRight:[.10,0],ArrowUp:[0,-.10],ArrowDown:[0,.10]}[event.key];
    if(!step)return;
    event.preventDefault();
    screen.setAttribute('data-looking','');
    move(x+step[0],y+step[1]);
  };
  toggle.onclick=()=>{
    const full=screen.toggleAttribute('data-full');
    toggle.setAttribute('aria-pressed',String(full));
    toggle.textContent=full?'Return to the lens':'Show the entire photo';
  };
  move(x,y);
  figure.append(screen,caption);
  return figure;
}

function album(body, initial) {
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
    image.src = String(src).replace(/\.webp$/, '-thumb.webp');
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
    observation.textContent=observations[index];
  }
  const observations=[
    'Look at the open hands. Bob holds his palms below the figure’s.',
    'Bob’s hand comes up toward the dish the angel is holding.',
    'Bob’s lower hand hovers just above the figure’s bowed head.',
    'Both hands reach for the apple, the way the child beside her does.',
    'Bob leans away as if the warrior had just looked down.',
    'Bob kneels and looks up at the same angle as the veiled figure.',
  ];
  const observation=element('p','reveal-observation');
  observation.hidden=true;
  const spot=element('button','reveal-observe-button','Spot the exchange');
  spot.type='button';
  spot.setAttribute('aria-expanded','false');
  spot.onclick=()=>{
    observation.hidden=!observation.hidden;
    spot.setAttribute('aria-expanded',String(!observation.hidden));
  };
  choose(Number.isInteger(initial) && museum[initial]?initial:0);
  body.append(orbit,spot,observation);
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
    panel.setAttribute('aria-label', {album:'Museum photographs',atlas:'Travel atlas',lens:'Sunset photograph'}[type] || action.caption || 'Photograph');
    if (type==='album') album(body,action.selected);
    else if (type==='atlas') atlas(body);
    else if (type==='lens') body.append(lens(action));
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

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

// Choose your pose: six polaroids float on a paper carousel. Swipe, drag,
// use the arrows or tap a side print to bring it to the front.
function album(body, initial) {
  const observations=[
    'Look at the open hands. Bob holds his palms below the figure’s.',
    'Bob’s hand comes up toward the dish the angel is holding.',
    'Bob’s lower hand hovers just above the figure’s bowed head.',
    'Both hands reach for the apple, the way the child beside her does.',
    'Bob leans away as if the warrior had just looked down.',
    'Bob kneels and looks up at the same angle as the veiled figure.',
  ];
  const count=museum.length, step=360/count;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  body.append(element('h3', 'reveal-heading', 'Answer the museum'));
  const stage=element('div','carousel-stage');
  stage.tabIndex=0;
  stage.setAttribute('role','group');
  stage.setAttribute('aria-roledescription','carousel');
  stage.setAttribute('aria-label','Six museum photographs. Use the arrow keys to turn.');
  const ring=element('div','carousel-ring');
  const cards=museum.map(([title,src,alt],index)=>{
    const card=element('figure','carousel-card');
    const float=element('div','carousel-float');
    float.style.setProperty('--delay',(index*-.7)+'s');
    const image=new Image();
    image.decoding='async';
    image.src=src;
    image.alt=alt;
    image.draggable=false;
    float.append(image,element('figcaption','',title));
    card.append(float);
    card.onclick=()=>{if(!moved)go(index);};
    ring.append(card);
    return card;
  });
  stage.append(ring);
  const caption=element('div','carousel-caption');
  caption.setAttribute('aria-live','polite');
  const title=element('p','carousel-title');
  const note=element('p','carousel-note');
  caption.append(title,note);
  const controls=element('div','carousel-controls');
  const previous=element('button','carousel-arrow','←');
  const next=element('button','carousel-arrow','→');
  const count_=element('span','carousel-count');
  previous.type=next.type='button';
  previous.setAttribute('aria-label','Previous photograph');
  next.setAttribute('aria-label','Next photograph');
  controls.append(previous,count_,next);

  let angle=0, current=0, moved=false, frame;
  function render(){
    ring.style.transform='translateZ(calc(var(--radius) * -1)) rotateY('+(-angle)+'deg)';
    cards.forEach((card,i)=>{
      let offset=((i*step-angle)%360+540)%360-180;
      const facing=Math.cos(offset*Math.PI/180);
      card.style.transform='rotateY('+(i*step)+'deg) translateZ(calc(var(--radius) + '+(Math.pow(Math.max(0,facing),4)*44).toFixed(1)+'px)) rotateY('+(-offset*.35)+'deg)';
      card.style.opacity=String(Math.min(1,Math.max(0,(facing+.6)/1.1)));
      card.style.setProperty('--dim',(.45*(1-Math.max(0,facing))).toFixed(3));
      card.style.zIndex=String(Math.round(facing*10)+10);
      card.toggleAttribute('data-front',Math.abs(offset)<step/2);
    });
  }
  function settle(index){
    current=(index%count+count)%count;
    const [name]=museum[current];
    title.textContent=name;
    note.textContent=observations[current];
    count_.textContent=(current+1)+' / '+count;
    cards.forEach((card,i)=>card.querySelector('img').setAttribute('aria-hidden',String(i!==current)));
  }
  function go(index){
    // Turn the shortest way round to the chosen print.
    let target=index*step, delta=((target-angle)%360+540)%360-180;
    const from=angle, to=angle+delta, start=performance.now(), span=still?0:520;
    cancelAnimationFrame(frame);
    settle(index);
    const tick=now=>{
      const t=span?Math.min(1,(now-start)/span):1;
      angle=from+(to-from)*(1-Math.pow(1-t,3));
      render();
      if(t<1)frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
  }
  previous.onclick=()=>go(current-1);
  next.onclick=()=>go(current+1);
  stage.onkeydown=event=>{
    const delta={ArrowLeft:-1,ArrowRight:1}[event.key];
    if(!delta)return;
    event.preventDefault();
    go(current+delta);
  };
  let dragX=null, dragAngle=0;
  stage.addEventListener('pointerdown',event=>{
    dragX=event.clientX; dragAngle=angle; moved=false;
    cancelAnimationFrame(frame);
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener('pointermove',event=>{
    if(dragX===null)return;
    const dx=event.clientX-dragX;
    if(Math.abs(dx)>6)moved=true;
    angle=dragAngle-dx*(step/Math.max(150,stage.clientWidth*.42));
    render();
  });
  const release=()=>{
    if(dragX===null)return;
    dragX=null;
    if(moved)go(Math.round(angle/step));
    setTimeout(()=>{moved=false;},0);
  };
  stage.addEventListener('pointerup',release);
  stage.addEventListener('pointercancel',release);
  const start=Number.isInteger(initial)&&museum[initial]?initial:0;
  angle=start*step;
  settle(start);
  render();
  body.append(stage,caption,controls);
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

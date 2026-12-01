// The roof is fixed. Four larger pieces and eight single squares fill eighteen cells.
const pieces = [
  { id:'stage', room:'Stage', label:'CV', x:1,y:2,w:2,h:2, figure:'p09', photo:'09' },
  { id:'gallery', room:'Gallery', label:'Answer the Museum', x:0,y:0,w:2,h:1, figure:'p03b', photo:'03' },
  { id:'train', room:'Train', label:'Crossing Lives', x:3,y:0,w:1,h:2, figure:'p63', photo:'63' },
  { id:'cabin', room:'Log cabin', label:'Carryistic', x:0,y:3,w:1,h:2, figure:'p76', photo:'76' },
  { id:'kitchen', room:'Kitchen', label:'Eating Simulator', x:2,y:0, figure:'p26b', photo:'26' },
  { id:'darkroom', room:'Darkroom', label:'Six Flights', x:0,y:2, figure:'p34', photo:'34' },
  { id:'gym', room:'Gym', label:'Asterwind', x:0,y:1, figure:'p54', photo:'54' },
  { id:'library', room:'Library', label:'Heat & Health', x:2,y:1, figure:'p52', photo:'52' },
  { id:'reading', room:'Reading room', label:'Glutamate Atlas', x:3,y:2, figure:'p67b', photo:'67' },
  { id:'balcony', room:'Balcony', label:'GX Board Counter', x:3,y:3, figure:'p15', photo:'15' },
  { id:'finish', room:'Finish line', label:'Pocket Rain', x:1,y:4, figure:'p21', photo:'21' },
  { id:'meditation', room:'Meditation', label:'Original Room', x:2,y:4, figure:'p85', photo:'85' },
];
const roof = { id:'roof', room:'Roof', label:'Meet Bob', figure:'p40b', photo:'40' };
const byId = new Map([roof,...pieces].map(room => [room.id, room]));
const originalCut = '../ideation/round3/';
const poster = id => id === 'gallery' ? '../ideation/round4/films/gallery/wide-start.jpg' : '../ideation/round7/doors/' + id + '/wide.jpg';
const $ = id => document.getElementById(id);
const board = $('board'), drawer = $('drawer'), stage = $('stage');
const buttons = new Map();
const start = () => pieces.map(({x,y}) => ({x,y}));
let layout = start(), past = [], current = null, selected = 0, sliding = false;
let returnFocus, returning = false, printOpen = false, pinned = false, peeking = false;
let firstPoint, openingAnimation;
const noMotion = matchMedia('(prefers-reduced-motion: reduce)');

function canMove(index, dx, dy) {
  const x = layout[index].x + dx, y = layout[index].y + dy;
  const w = pieces[index].w || 1, h = pieces[index].h || 1;
  if (x < 0 || y < 0 || x+w > 4 || y+h > 5) return false;
  return layout.every((other,i) => i === index || x+w <= other.x || y+h <= other.y ||
    x >= other.x+(pieces[i].w || 1) || y >= other.y+(pieces[i].h || 1));
}
function renderBoard() {
  const won = layout[0].x === 1 && layout[0].y === 3;
  board.classList.toggle('sliding', sliding);
  pieces.forEach(({id,label}, i) => {
    const btn = buttons.get(id);
    btn.style.setProperty('--x', layout[i].x);
    btn.style.setProperty('--y', layout[i].y);
    btn.setAttribute('aria-label', (sliding ? 'Select ' : 'Open ') + label);
    if (sliding) btn.setAttribute('aria-pressed', String(i === selected));
    else btn.removeAttribute('aria-pressed');
  });
  $('slide').setAttribute('aria-pressed', String(sliding));
  $('browse').setAttribute('aria-pressed', String(!sliding));
  $('puzzle').hidden = !sliding;
  document.querySelector('.exit').hidden = !sliding;
  $('reset').disabled = $('undo').disabled = !past.length;
  document.querySelectorAll('[data-dx]').forEach(b => {
    b.disabled = !canMove(selected, +b.dataset.dx, +b.dataset.dy);
  });
  $('moves').textContent = won ? 'Curtain call! You brought the CV drawer to the exit in ' + past.length + ' moves.' :
    pieces[selected].label + ' selected · ' + past.length + (past.length === 1 ? ' move' : ' moves');
}
function move(i, dx, dy) {
  if (!sliding || !canMove(i,dx,dy)) return;
  past.push(layout);
  layout = layout.map((p,j) => i === j ? {x:p.x+dx,y:p.y+dy} : p);
  renderBoard();
}
pieces.forEach((piece,i) => {
  const btn = document.createElement('button'), label = document.createElement('span');
  btn.type = 'button';
  btn.className = 'tile' + (i === 0 ? ' hero' : '');
  btn.style.setProperty('--poster', 'url("' + poster(piece.id) + '")');
  btn.style.setProperty('--w', piece.w || 1);
  btn.style.setProperty('--h', piece.h || 1);
  label.textContent = piece.label;
  btn.append(label);
  buttons.set(piece.id,btn);
  board.append(btn);
  btn.addEventListener('click', () => {
    if (!sliding) return choose(piece.id,btn);
    selected = i;
    renderBoard();
  });
  const steps = {ArrowUp:[0,-1], ArrowDown:[0,1], ArrowLeft:[-1,0], ArrowRight:[1,0]};
  btn.addEventListener('keydown', e => {
    if (!sliding || !steps[e.key]) return;
    e.preventDefault();
    selected = i;
    move(i,...steps[e.key]);
    renderBoard();
  });
  let drag;
  btn.addEventListener('pointerdown', e => {
    if (!sliding || !e.isPrimary || e.button !== 0) return;
    drag = [e.clientX,e.clientY];
    btn.setPointerCapture(e.pointerId);
    selected = i;
    renderBoard();
  });
  btn.addEventListener('pointercancel', () => { drag = null; });
  btn.addEventListener('pointerup', e => {
    if (!drag) return;
    const dx = e.clientX-drag[0], dy = e.clientY-drag[1];
    drag = null;
    if (Math.max(Math.abs(dx),Math.abs(dy)) < 15) return;
    if (Math.abs(dx) > Math.abs(dy)) move(i,Math.sign(dx),0);
    else move(i,0,Math.sign(dy));
  });
});
$('browse').onclick = () => { sliding = false; renderBoard(); };
$('slide').onclick = () => { sliding = true; renderBoard(); };
$('reset').onclick = () => { layout = start(); past = []; selected = 0; renderBoard(); };
$('undo').onclick = () => { if (past.length) layout = past.pop(); renderBoard(); };
document.querySelectorAll('[data-dx]').forEach(b => b.onclick = () => move(selected,+b.dataset.dx,+b.dataset.dy));
renderBoard();

function drawPrint() {
  const actual = pinned || peeking;
  $('compare').classList.toggle('show-photo',actual);
  $('compare').setAttribute('aria-pressed',String(pinned));
  $('compare').setAttribute('aria-label',pinned ? 'Show the paper portrait' : 'Pin the original photograph');
  $('photo-switch').textContent = pinned ? 'Show paper portrait' : 'Show photograph';
  $('print-label').textContent = actual ? 'Source photograph' : 'Paper portrait';
}
function displayPrint(open, event) {
  printOpen = open;
  pinned = peeking = false;
  firstPoint = event && 'clientX' in event && event.detail ? [event.clientX,event.clientY] : null;
  stage.hidden = open;
  $('portrait').hidden = !open;
  $('photo-switch').hidden = !open;
  $('turn').textContent = open ? 'Back to the stage ↶' : 'Turn over for the portrait ↻';
  $('portrait-status').textContent = open ? 'Paper portrait. Choose Show photograph to see the source.' : '';
  if (open && event?.currentTarget === stage) $('compare').focus({preventScroll:true});
  drawPrint();
}
function togglePhoto() {
  pinned = !pinned;
  peeking = false;
  firstPoint = null;
  drawPrint();
  $('portrait-status').textContent = pinned ? 'Showing the source photograph.' : 'Showing the paper portrait.';
}
$('turn').onclick = event => displayPrint(!printOpen,event);
stage.onclick = event => displayPrint(true,event);
$('compare').onclick = togglePhoto;
$('photo-switch').onclick = togglePhoto;
// Opening on a pointer already over the print must show the paper first. Track
// real movement outside it too, in case the pointer later returns to the same spot.
window.addEventListener('pointermove', e => {
  if (printOpen && firstPoint && Math.hypot(e.clientX-firstPoint[0],e.clientY-firstPoint[1]) >= 8) firstPoint = null;
}, {capture:true});
$('compare').addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || pinned || peeking || !printOpen) return;
  if (firstPoint) return;
  peeking = true;
  drawPrint();
});
$('compare').addEventListener('pointerleave', () => { peeking = false; firstPoint = null; drawPrint(); });

function show(id, trigger) {
  const room = byId.get(id);
  if (!room || current === id) return;
  if (current) (buttons.get(current) || $('roof')).classList.remove('withdrawn');
  const work = window.BobDestinations.rooms[room.room], pilot = id === 'stage';
  current = id;
  returnFocus = trigger || buttons.get(id) || $('roof');
  const source = buttons.get(id) || $('roof');
  const slot = source.getBoundingClientRect();
  source.classList.add('withdrawn');
  displayPrint(false);
  stage.classList.remove('play');
  stage.classList.toggle('stock', !pilot);
  stage.style.setProperty('--poster','url("' + poster(id) + '")');
  stage.querySelector('.scene-print').hidden = pilot;
  $('compare').classList.toggle('award-print',pilot);
  $('actor').src = originalCut + 'figures/' + room.figure + '.webp';
  $('cutout').src = $('actor').src;
  $('photo').src = originalCut + 'frames/' + room.photo + '.jpg';
  $('photo').alt = pilot ? 'Bob holding his poetry award beside the City Literary Awards 2026 ceremony screen.' : 'Source photograph for the ' + room.label + ' drawer.';
  $('apron-title').textContent = pilot ? 'The reading lamp' : room.label;
  $('work-type').textContent = pilot ? 'Bob’s CV · Reading and writing' : room.room;
  $('room-heading').textContent = pilot ? 'The lamp would like a sample.' : work.title;
  $('room-copy').textContent = pilot ? 'The slip says Temple of Cement, the poem that earned me a City Literary Awards commendation in 2026. Open my CV and you’ll find it alongside my public health research and fieldwork.' : work.bridge;
  $('room-credit').textContent = pilot ? 'Shen Ruililin · New Poetry Recommended Award' : work.credit;
  $('project').textContent = work.action + ' ↗';
  $('project').href = new URL(work.href,'https://bobshen.dev/v2/work/destinations.js').href;
  if (!drawer.open) drawer.showModal();
  drawer.scrollTop = 0;
  $('shut').focus({preventScroll:true});
  const space = $('stage-space'), final = space.getBoundingClientRect();
  openingAnimation?.cancel();
  if (!noMotion.matches && trigger && slot.bottom > 0 && slot.top < innerHeight) {
    const dx = slot.x + slot.width/2 - final.x - final.width/2;
    const dy = slot.y + slot.height/2 - final.y - final.height/2;
    openingAnimation = space.animate([
      {transform:'translate(' + dx + 'px,' + dy + 'px) scale(' + (slot.width/final.width) + ',' + (slot.height/final.height) + ')'},
      {offset:.52,transform:'translate(' + (dx*.44) + 'px,' + (dy*.47+12) + 'px) perspective(900px) rotateX(12deg) rotateY(-7deg) scale(.76)'},
      {transform:'none'},
    ],{duration:460,easing:'cubic-bezier(.19,.77,.25,1)'});
  }
  if (pilot) { void stage.offsetWidth; stage.classList.add('play'); }
  if (trigger) window.BobScore.select(id);
  else window.BobScore.select(id,{playing:false});
}
function hide() {
  if (!drawer.open) return;
  (buttons.get(current) || $('roof')).classList.remove('withdrawn');
  window.BobScore.leave();
  openingAnimation?.cancel();
  current = null;
  drawer.close();
  returnFocus?.focus({preventScroll:true});
}
function choose(id, trigger) {
  history.pushState({paperDrawer:id},'', '#' + id);
  show(id,trigger);
}
function followLocation() {
  returning = false;
  const id = location.hash.slice(1);
  if (byId.has(id)) show(id);
  else hide();
}
function closeDrawer() {
  if (returning) return;
  if (history.state?.paperDrawer === current) {
    returning = true;
    history.back();
  } else {
    history.replaceState(null,'',location.pathname + location.search);
    hide();
  }
}
$('roof').onclick = () => choose('roof',$('roof'));
$('audition').onclick = () => choose('stage',$('audition'));
$('shut').onclick = closeDrawer;
drawer.addEventListener('cancel', e => { e.preventDefault(); closeDrawer(); });
drawer.addEventListener('click', e => { if (e.target === drawer) closeDrawer(); });
window.addEventListener('popstate',followLocation);
window.addEventListener('hashchange',followLocation);
followLocation();

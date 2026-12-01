const gallery = document.querySelector('.photographs');
const prints = [...gallery.querySelectorAll('figure')];
const controls = gallery.querySelector('.print-controls');
const position = controls.querySelector('.position');
const contactSheet = document.querySelector('.contact-sheet');

const thumbnails = prints.map((print, index) => {
  const title = print.querySelector('figcaption').textContent;
  const thumb = print.querySelector('img').cloneNode();
  thumb.alt = '';
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', 'Show ' + title);
  button.append(thumb);
  button.addEventListener('click', () => show(index));
  contactSheet.append(button);
  return button;
});

// Coordinates follow the original photograph, including when the print changes size.
const encounters = {
  'open-palms': [[29,31],[29,50],'Two open palms, one above the other. Bob even leaves the same small bend at the elbow.'],
  'the-offering': [[40,32],[38,40],'The carved hand opens just above two waiting hands. A few inches of air complete the exchange.'],
  'a-hand-for-the-angel': [[45,51],[53,50],'The angel holds the dish level. A fingertip reaches in from the right, just over its rim.'],
  'ready-for-the-catch': [[26,16],[55,48],'Start at the discus, then follow the diagonal down to the pair of hands ready to receive it.'],
  'a-question-of-scale': [[54,43],[53,50],'The black silhouette towers above Bob. One hand at its lower edge makes it look almost light enough to lift.'],
  'one-seat-left': [[33,47],[79,73],'A striped chair is carried across the picture on the wall. Its stripes turn up again on the empty chair beside Bob.'],
};
const look = document.createElement('button');
look.type = 'button';
look.className = 'look-button';
const observation = document.createElement('p');
observation.className = 'observation';
observation.id = 'pair-note';
observation.setAttribute('aria-live','polite');
look.setAttribute('aria-controls',observation.id);
gallery.insertBefore(look,controls);
gallery.insertBefore(observation,controls);
for(const print of prints){
  const image=print.querySelector('img');
  const face=document.createElement('span');
  face.className='print-face';
  image.before(face);
  face.append(image);
  const [first,second]=encounters[print.id];
  for (const [i,pos] of [first,second].entries()){
    const mark=document.createElement('span');
    mark.className=i?'mark reply':'mark';
    mark.style.setProperty('--x',pos[0]+'%'); mark.style.setProperty('--y',pos[1]+'%');
    mark.setAttribute('aria-hidden','true');mark.hidden=true;
    face.append(mark);
  }
}
let current = 0;
function lookCloser(on){
  const print=prints[current];
  print.querySelectorAll('.mark').forEach(m=>m.hidden=!on);
  look.setAttribute('aria-pressed',String(on));
  look.textContent=on?'Hide the marks':'Spot the exchange';
  observation.textContent=on?encounters[print.id][2]:'';
  observation.hidden=!on;
}
look.addEventListener('click',()=>lookCloser(look.getAttribute('aria-pressed')!=='true'));

function show(index) {
  current = (index + prints.length) % prints.length;
  prints.forEach((print, i) => {
    print.hidden = i !== current;
    thumbnails[i].setAttribute('aria-pressed', String(i === current));
  });
  lookCloser(false);
  const source=['03','64','69','65'][current];
  const back=document.querySelector('.topline a');
  back.href='../?room=gallery&stay=photo'+(source?'&print='+source:'');
  position.textContent = (current + 1) + ' / ' + prints.length;
  position.setAttribute('aria-label', 'Photo ' + (current + 1) + ' of ' + prints.length + '. ' + prints[current].querySelector('figcaption').textContent);
  const url = new URL(location.href);
  if (current) url.searchParams.set('photo', prints[current].id);
  else url.searchParams.delete('photo');
  history.replaceState(null, '', url);
}
const photo = new URL(location.href).searchParams.get('photo');
const requested = prints.findIndex(print => print.id === photo);
show(Math.max(requested, 0));
gallery.classList.add('interactive');
controls.hidden = contactSheet.hidden = false;
controls.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => show(current + Number(button.dataset.direction)));
});
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || document.querySelector('dialog[open]')) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    show(current + (event.key === 'ArrowRight' ? 1 : -1));
  }
});

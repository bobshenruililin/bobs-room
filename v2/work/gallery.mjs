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

let current = 0;
function show(index) {
  current = (index + prints.length) % prints.length;
  prints.forEach((print, i) => {
    print.hidden = i !== current;
    thumbnails[i].setAttribute('aria-pressed', String(i === current));
  });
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
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    show(current + (event.key === 'ArrowRight' ? 1 : -1));
  }
});

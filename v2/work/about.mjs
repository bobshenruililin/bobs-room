const prints = [...document.querySelectorAll('.album figure')];
const strip = document.querySelector('.album-tabs');
const url = new URL(location.href);
const choices = prints.map((print, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  const photo = print.querySelector('img');
  const thumb = new Image();
  thumb.src = photo.currentSrc || photo.src;
  thumb.alt = '';
  button.setAttribute('aria-label', 'Show photo ' + (index + 1) + '. ' + photo.alt);
  button.append(thumb);
  button.addEventListener('click', () => show(index));
  strip.append(button);
  return button;
});
function show(index) {
  for (const [i, print] of prints.entries()) {
    print.hidden = i !== index;
    choices[i].setAttribute('aria-pressed', String(i === index));
  }
  const previous = url.href;
  if (index) url.searchParams.set('print', prints[index].id);
  else url.searchParams.delete('print');
  if (previous !== url.href) history.replaceState(history.state, '', url);
}
show(Math.max(0, prints.findIndex(p => p.id === url.searchParams.get('print'))));
strip.hidden = false;

const prints = [...document.querySelectorAll('.album figure')];
const strip = document.querySelector('.album-tabs');
const url = new URL(location.href);
const choices = prints.map((print, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = print.querySelector('strong').textContent;
  button.addEventListener('click', () => show(index));
  strip.append(button);
  return button;
});
function show(index) {
  for (const [i, print] of prints.entries()) {
    print.hidden = i !== index;
    choices[i].setAttribute('aria-pressed', String(i === index));
  }
  if (index) url.searchParams.set('print', prints[index].id);
  else url.searchParams.delete('print');
  history.replaceState(history.state, '', url);
}
show(Math.max(0, prints.findIndex(p => p.id === url.searchParams.get('print'))));
strip.hidden = false;

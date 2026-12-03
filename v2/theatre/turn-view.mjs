import { createTurn, works } from './carryistic.mjs';

export function trackTurn(name) {
  window.va?.('event', {name, data: {room: 'cabin'}});
}

export function mountTurn(view, work, {still, atEnd, onChange, onPhoto, onRay, onLink}) {
  const main = view.querySelector('.turn-stage-copy');
  const caption = main.querySelector('.theatre-caption');
  const action = main.querySelector('.turn-play');
  const replay = main.querySelector('.turn-replay');
  const skip = main.querySelector('.turn-skip');
  const decisions = view.querySelector('.turn-decisions');
  const evidence = view.querySelector('.turn-evidence');
  const note = evidence.querySelector('.turn-note');
  const rays = evidence.querySelector('.turn-rays');
  const rayChoices = rays.querySelector('.turn-ray-choices');
  const rayName = rays.querySelector('.turn-ray-name');
  const receipts = evidence.querySelector('.turn-receipts');
  const before = receipts.querySelector('[data-turn-receipt="before"]');
  const after = receipts.querySelector('[data-turn-receipt="after"]');
  const alternatives = receipts.querySelector('[data-turn-alternatives]');
  const photo = receipts.querySelector('[data-turn-photo]');
  const listeners = new AbortController();
  const listen = (node, type, handler) => node.addEventListener(type, handler, {signal:listeners.signal});
  const turn = createTurn({still, atEnd, onChange:render});
  let started = false;
  const captions = {
    draft: 'Carry’s first portfolio was one long scroll.',
    note: 'A note slides under the door.',
    read: 'Carry wanted a way to choose.',
    throw: 'The log was the scroll.',
    use: 'Fifteen rays. One for each work.',
  };

  function setCaption(line) {
    if (caption.textContent !== line) caption.textContent = line;
  }

  function render(phase) {
    view.dataset.turn = phase;
    const playable = started || atEnd;
    const turnRevealed = ['read','throw','use'].includes(phase);
    const choose = phase === 'use';
    const prompts = {note:'Open Carry’s note', read:'Throw the log', use:'Pick a ray'};
    action.hidden = !playable || !prompts[phase];
    if (!action.hidden) action.textContent = prompts[phase];
    replay.hidden = !playable || !choose;
    skip.hidden = !playable || choose;
    decisions.hidden = !turnRevealed;
    evidence.hidden = !turnRevealed;
    note.hidden = !turnRevealed;
    receipts.hidden = !choose;
    rays.hidden = !choose;
    setCaption(playable ? captions[phase] : '');
    if (phase === 'read') trackTurn('act_evidence_open');
    if (phase === 'throw') trackTurn('act_turn');
    onChange();
  }

  function highlight(id, fromStage = false) {
    const work = works.find(entry => entry.id === id);
    rayName.textContent = work?.title || 'Choose a colour to open a work.';
    if (!fromStage) onRay(id);
  }

  main.hidden = false;
  note.querySelector('blockquote').textContent = '“'+work.turn.quote+'”';
  for (const item of decisions.querySelectorAll('[data-turn-copy]')) item.textContent = work.turn[item.dataset.turnCopy];
  before.href = work.turn.walkthrough;
  after.href = work.href;
  alternatives.href = work.turn.alternatives;
  for (const anchor of [before,after,alternatives]) {
    anchor.target = '_blank';
    anchor.rel = 'noopener';
  }
  before.querySelector('img').src = new URL('art/turn-carry-before.webp', import.meta.url);
  after.querySelector('img').src = new URL('../../docs/redesign/ideation/round10/board/carryistic-live.webp', import.meta.url);

  const chips = works.map(({id, title, color, href}) => {
    const chip = document.createElement('a');
    chip.href = href;
    chip.style.setProperty('--ray', color);
    chip.title = title;
    chip.setAttribute('aria-label', title+' on Carryistic');
    const name = document.createElement('span');
    name.textContent = title;
    chip.append(name);
    listen(chip, 'pointerenter', () => highlight(id));
    listen(chip, 'pointerleave', () => highlight(null));
    listen(chip, 'focus', () => highlight(id));
    listen(chip, 'blur', () => highlight(null));
    listen(chip, 'click', onLink);
    return chip;
  });
  rayChoices.replaceChildren(...chips);

  function read() {
    const opened = turn.read();
    if (opened) action.focus({preventScroll:true});
    return opened;
  }

  function throwLog() {
    const thrown = turn.throwLog();
    if (thrown && still) trackTurn('act_turn');
    if (thrown && !still) main.focus({preventScroll:true});
    return thrown;
  }

  listen(action, 'click', () => {
    if (read() || throwLog()) return;
    if (turn.phase() === 'use') rays.querySelector('h3').focus();
  });
  replay.textContent = still ? 'Play the scene' : 'Replay the scene';
  listen(replay, 'click', () => {
    turn.replay();
    skip.focus({preventScroll:true});
  });
  listen(skip, 'click', event => {
    event.preventDefault();
    turn.finish();
    rays.querySelector('h3').focus();
  });
  listen(photo, 'click', () => onPhoto(photo));
  render(turn.phase());

  return {
    story: turn, highlight, read, throwLog,
    start() {
      if (started) return;
      started = true;
      trackTurn('room_open');
      turn.start();
      render(turn.phase());
    },
    line(text) {
      if (turn.phase() === 'throw') setCaption(text || captions.throw);
    },
    destroy() {
      turn.destroy();
      listeners.abort();
      main.hidden = decisions.hidden = evidence.hidden = true;
      delete view.dataset.turn;
    },
  };
}

export function turnNoteIndex(id) {
  return id ? works.findIndex(entry => entry.id === id) : -1;
}

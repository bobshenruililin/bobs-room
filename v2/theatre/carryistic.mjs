// The ray order, colours and fragment identifiers come from Carryistic’s live entrance.
export const carryistic = 'https://carryistic.vercel.app/';

export const works = Object.freeze([
  ['P01', 'Dusk til Dawn', '#3a6fa0'],
  ['P10', 'Record-store portraits', '#0c15bd'],
  ['P05', 'Fly', '#2c7abc'],
  ['P04', 'Streets of New York', '#df5877'],
  ['P06', 'DC Chronicles', '#922626'],
  ['P03', 'The Blackout Awaits', '#6d2423'],
  ['P08', 'To Bleed in Liquid Gold', '#b3150d'],
  ['P13', 'Artful and Grateful', '#a84a32'],
  ['P14', 'Italy in motion', '#b4531f'],
  ['P07', 'Proud Daddy', '#885529'],
  ['P11', 'Record-store shoot', '#c28356'],
  ['P15', 'Domus Dei', '#b8913f'],
  ['P09', 'Graphic pose studies', '#f8fb04'],
  ['P12', 'First Weeks at RISD', '#b0aaa7'],
  ['P02', 'Blackout photographs', '#fefefe'],
].map(([id, title, color]) => ({id, title, color, href: `${carryistic}#${id}`})));

export const TURN = Object.freeze({draft: 6, noteHold: 6, release: 10, end: 13.8});

// Rooms other than the cabin stage their turn on one continuous clock: the
// turn picks up at second 8, exactly where the evidence pause holds, so the
// set never jumps. The cabin keeps its accepted beat at 10.
export function createTurn({atEnd = false, still = false, onChange, auto, release = TURN.release, now = () => performance.now()}) {
  let phase = atEnd ? 'use' : 'draft';
  let started, timer;

  function change(next) {
    clearTimeout(timer);
    phase = next;
    started = now();
    if (next === 'draft') timer = setTimeout(() => change('note'), still ? 900 : TURN.draft * 1000);
    if (next === 'note') timer = setTimeout(() => change('read'), TURN.noteHold * 1000);
    if (next === 'read' && auto) timer = setTimeout(auto, 6500);
    if (next === 'throw') timer = setTimeout(() => change('use'), still ? 0 : (TURN.end - release) * 1000);
    onChange(next);
  }

  function read() {
    if (phase !== 'note') return false;
    change('read');
    return true;
  }

  function throwLog() {
    if (phase !== 'read') return false;
    change(still ? 'use' : 'throw');
    return true;
  }

  function sample(at) {
    const seconds = started === undefined ? 0 : Math.max(0, (at - started) / 1000);
    if (phase === 'draft') return {time: still ? TURN.draft - .02 : Math.min(TURN.draft - .02, seconds), moving: !still && started !== undefined};
    if (phase === 'note') return {time: 6 + (still ? 2 : Math.min(2, seconds)), moving: !still && seconds < TURN.noteHold};
    if (phase === 'throw') return {time: Math.min(TURN.end, release + seconds), moving: true};
    return {time: phase === 'use' ? TURN.end : 8, moving: false};
  }

  return {
    start() { if (started === undefined && phase === 'draft') change('draft'); },
    replay() { change('draft'); },
    finish() { change('use'); },
    read, throwLog, sample,
    phase: () => phase,
    destroy() { clearTimeout(timer); },
  };
}

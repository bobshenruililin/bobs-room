import { createTurn, works } from './carryistic.mjs';

export function trackTurn(name, room) {
  window.va?.('event', {name, data:{room}});
}

const cabinCaptions = {
  draft:'Carry’s first portfolio was one long scroll.',
  note:'A note slides under the door.',
  read:'Carry wanted a way to choose.',
  throw:'The log was the scroll.',
  use:'Fifteen rays. One for each work.',
};

export function mountTurn(view, work, {
  id, still, atEnd, onChange, onPhoto, onRay, onLink, onUse, onChoice, onPhase,
}) {
  const main = view.querySelector('.turn-stage-copy');
  const caption = main.querySelector('.theatre-caption');
  const action = main.querySelector('.turn-play');
  const choices = main.querySelector('.turn-choices');
  const replay = main.querySelector('.turn-replay');
  const skip = main.querySelector('.turn-skip');
  const decisions = view.querySelector('.turn-decisions');
  const evidence = view.querySelector('.turn-evidence');
  const note = evidence.querySelector('.turn-note');
  const noteText = note.querySelector('blockquote');
  const noteCredit = note.querySelector('[data-turn-note-credit]');
  const rays = evidence.querySelector('.turn-rays');
  const rayChoices = rays.querySelector('.turn-ray-choices');
  const rayName = rays.querySelector('.turn-ray-name');
  const receipts = evidence.querySelector('.turn-receipts');
  const listeners = new AbortController();
  const listen = (node,type,handler)=>node.addEventListener(type,handler,{signal:listeners.signal});
  const config = work.turn;
  const cabin = id === 'cabin';
  const captions = config.captions || cabinCaptions;
  const options = config.choices || [];
  const questions = config.questions || [];
  const context = {choice:null,step:0,lastAction:0};
  let selectedRay;
  const shownDecision = decisions.querySelectorAll('[data-turn-copy]');
  const auto = config.auto === false || cabin ? undefined : () => advance(true);
  const turn = createTurn({still,atEnd,onChange:render,auto});
  let started = false;
  let previous;
  turn.context = () => context;

  function setCaption(line) {
    if (caption.textContent !== line) caption.textContent = line;
  }

  function render(phase) {
    view.dataset.turn = phase;
    const playable = started || atEnd;
    const showEvidence = phase === 'read' || phase === 'throw' || phase === 'use';
    const finished = phase === 'use';
    const chosen = phase === 'read' && options.length && !context.choice?.advances;
    const labels = {
      note:config.openLabel || 'Open Carry’s note',
      read:config.turnLabel || 'Throw the log',
      use:config.useLabel || (cabin ? 'Pick a ray' : ''),
    };
    action.hidden = !playable || !labels[phase] || Boolean(chosen);
    if (!action.hidden) action.textContent = labels[phase];
    choices.hidden = !playable || !chosen;
    replay.hidden = !playable || !finished;
    skip.hidden = !playable || finished;
    decisions.hidden = !showEvidence || !config.changed;
    const question = phase === 'read' && questions.length;
    noteText.textContent = question
      ? questions[context.step-1]?.answer || questions[0].prompt
      : config.quote ? '“'+config.quote+'”' : config.note || '';
    noteCredit.textContent = question && context.step
      ? questions[context.step-1].prompt
      : config.quoteCredit || (cabin ? 'Carry · Shared with permission' : '');
    noteCredit.hidden = !noteCredit.textContent;
    note.hidden = !showEvidence || !noteText.textContent;
    evidence.hidden = !showEvidence;
    receipts.hidden = !finished || !receipts.childElementCount;
    rays.hidden = !finished || !cabin;
    setCaption(playable ? captions[phase] || '' : '');
    if (phase !== previous) {
      if (phase === 'read') trackTurn('act_evidence_open',id);
      if (phase === 'throw') trackTurn('act_turn',id);
      onPhase?.(phase,previous);
      previous = phase;
    }
    onChange();
  }

  function highlight(id, fromStage=false) {
    const work=works.find(entry=>entry.id===id);
    if(work)selectedRay=work;
    rayName.textContent=work?.title || 'Choose a colour to open a work.';
    if(!fromStage)onRay(id);
  }

  function makeLink(title,href,{image,alt='',external=false,className}={}) {
    const anchor=document.createElement('a');
    anchor.href=href;
    if(className)anchor.className=className;
    if(external){anchor.target='_blank';anchor.rel='noopener';}
    if(image){
      const picture=new Image();
      picture.src=image;
      picture.alt=alt;
      picture.decoding='async';
      picture.loading='lazy';
      anchor.append(picture);
    }
    const label=document.createElement('span');
    label.textContent=title;
    anchor.append(label);
    if(!external)listen(anchor,'click',onLink);
    return anchor;
  }

  function button(text, handler) {
    const control=document.createElement('button');
    control.type='button';
    control.textContent=text;
    listen(control,'click',handler);
    return control;
  }

  function read() {
    const opened=turn.read();
    if(opened) (choices.hidden?action:choices.querySelector('button'))?.focus({preventScroll:true});
    return opened;
  }

  function choose(option, automatic=false) {
    if (turn.phase()!=='read')return;
    context.choice=option;
    context.lastAction=performance.now();
    onChoice?.(option);
    if(option.advances && !option.confirm) {
      advance(automatic);
      return;
    }
    render('read');
    if(option.feedback)setCaption(option.feedback);
    if(option.advances)action.focus({preventScroll:true});
  }

  function advance(automatic=false) {
    if(turn.phase()!=='read')return false;
    if(automatic && options.length && !context.choice?.advances){
      context.choice=options.find(option=>option.advances);
      context.lastAction=performance.now();
      onChoice?.(context.choice);
    }
    if(options.length && !context.choice?.advances)return false;
    if(questions.length && context.step<questions.length && !automatic){
      context.step++;
      context.lastAction=performance.now();
      render('read');
      setCaption(questions[context.step-1].prompt);
      return true;
    }
    if(questions.length)context.step=questions.length;
    const turned=turn.throwLog();
    if(turned && still)trackTurn('act_turn',id);
    if(turned && !automatic && !still)main.focus({preventScroll:true});
    return turned;
  }

  function finish() {
    if(options.length)context.choice=options.find(option=>option.advances);
    if(questions.length)context.step=questions.length;
    turn.finish();
    if(cabin)rays.querySelector('h3').focus();
    else view.querySelector('.theatre-destination:not([hidden])').focus({preventScroll:true});
  }

  main.hidden=false;
  skip.textContent=cabin?'Skip to the rays':'Skip to the result';
  for(const item of shownDecision){
    const value=config[item.dataset.turnCopy];
    item.textContent=value || '';
    item.parentElement.hidden=!value;
  }

  const papers = cabin ? [
    {title:'Before · Scroll ↗',href:config.walkthrough,image:new URL('art/turn-carry-before.webp',import.meta.url),external:true},
    {title:'After · Rays ↗',href:work.href,image:new URL('../../docs/redesign/ideation/round10/board/carryistic-live.webp',import.meta.url),external:true},
  ] : config.papers || [];
  const docLinks = cabin ? [{title:'See the alternatives ↗',href:config.alternatives,external:true}] : config.links || [];
  receipts.replaceChildren();
  if(config.résumé){
    const résumé=document.createElement('dl');
    résumé.className='turn-resume';
    for(const [label,text] of config.résumé){
      const term=document.createElement('dt');
      term.textContent=label;
      const detail=document.createElement('dd');
      detail.textContent=text;
      résumé.append(term,detail);
    }
    receipts.append(résumé);
  }
  if(papers.length){
    const prints=document.createElement('div');
    prints.className='turn-comparison';
    for(const paper of papers)prints.append(makeLink(paper.title,paper.href,paper));
    receipts.append(prints);
  }
  for(const link of docLinks)receipts.append(makeLink(link.title,link.href,{...link,className:'turn-text-link'}));
  if(cabin || config.photoLabel){
    const photo=button(config.photoLabel || 'Reveal the sunset photo',()=>onPhoto(photo));
    photo.className='turn-text-link';
    photo.dataset.turnPhoto='';
    receipts.append(photo);
  }
  if(cabin || config.carry){
    let held=false, holdTimer;
    const pickUp=()=>onUse('carry',cabin?{id:'ray',color:(selectedRay||works[0]).color}:config.carry);
    const carry=button(cabin?'Carry a ray':config.carry.label,()=>{if(!held)pickUp();});
    carry.className='turn-text-link';
    listen(carry,'pointerdown',event=>{
      if(event.pointerType!=='touch')return;
      held=false;
      holdTimer=setTimeout(()=>{held=true;pickUp();},475);
    });
    for(const type of ['pointerup','pointercancel','pointerleave'])listen(carry,type,()=>clearTimeout(holdTimer));
    listeners.signal.addEventListener('abort',()=>clearTimeout(holdTimer),{once:true});
    receipts.append(carry);
  }

  rayChoices.replaceChildren(...(cabin?works.map(({id,title,color,href})=>{
    const chip=makeLink(title,href);
    chip.style.setProperty('--ray',color);
    chip.title=title;
    chip.setAttribute('aria-label',title+' on Carryistic');
    listen(chip,'pointerenter',()=>highlight(id));
    listen(chip,'pointerleave',()=>highlight(null));
    listen(chip,'focus',()=>highlight(id));
    listen(chip,'blur',()=>highlight(null));
    return chip;
  }):[]));
  choices.replaceChildren(...options.map(option=>button(option.label,()=>choose(option))));
  if(config.useOptions){
    for(const [i,label] of config.useOptions.entries()){
      const item=button(label,()=>onUse('option',i,item));
      item.className='turn-text-link';
      receipts.append(item);
    }
  }

  listen(action,'click',()=>{
    if(read() || advance())return;
    if(turn.phase()==='use'){
      if(cabin)rays.querySelector('h3').focus();
      else onUse('use',null,action);
    }
  });
  replay.textContent=still?'Play the scene':'Replay the scene';
  listen(replay,'click',()=>{
    Object.assign(context,{choice:null,step:0,lastAction:0});
    turn.replay();
    skip.focus({preventScroll:true});
  });
  listen(skip,'click',event=>{event.preventDefault();finish();});
  render(turn.phase());

  return {
    story:turn, highlight, read, advance, choose(index){if(options[index])choose(options[index]);},
    start(){
      if(started)return;
      started=true;
      trackTurn('room_open',id);
      turn.start();
      render(turn.phase());
    },
    line(text){if(text && turn.phase()==='throw' && cabin)setCaption(text);},
    destroy(){
      turn.destroy();
      listeners.abort();
      main.hidden=decisions.hidden=evidence.hidden=true;
      delete view.dataset.turn;
    },
  };
}

export function turnNoteIndex(id) {
  return id ? works.findIndex(entry=>entry.id===id) : -1;
}

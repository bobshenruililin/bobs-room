import { rooms, source } from './rooms.mjs';
import { drawScene } from './scene.mjs';

const $ = selector => document.querySelector(selector);
const canvas = $('#scene');
const action = $('#action');
const gesture = $('#gesture');
const sceneLabel = $('#scene-label');
const roomNav = $('#rooms');
const status = $('#status');
const reduced = $('#reduced');
const sound = $('#sound');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const verdictButtons = [...document.querySelectorAll('[data-verdict]')];
const pointerVariants = new Set(['pose','tray','feed','scrub','spotlight','applause','chain','lens','count','gust','umbrella','log']);
const holdVariants = new Set(['handshake','applause','heat','run','breath']);
const stepTargets = { pose:3, count:10 };
const storageKey = 'bobs-room-lab-feedback-v1';
const defaultRoom = rooms.find(room => room.id === 'finish');
let feedback = {};
try { feedback = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
let room = defaultRoom;
let take = room.takes[0];
let assets = {};
let imageVersion = 0;
let frame = 0;
let pointer = null;
let audio;
let restorePlayFocus = false;
const state = { progress:0, playing:false, preview:false, down:false, count:0, cursor:{x:.5,y:.47,active:false}, sample:false };

reduced.checked = preference.matches;
preference.addEventListener('change',event => {
  reduced.checked = event.matches;
  reset();
});
$('#device').value = matchMedia('(max-width:670px)').matches?'phone':'laptop';
$('#mat').dataset.device = $('#device').value;

function asset(path) { return globalThis.labAssets?.[path] || path; }
function load(path) {
  const img = new Image();
  img.src = asset(path);
  return img.decode().then(() => img, () => null);
}
const world = load(source+'world-building.webp');
const key = () => room.id+'/'+take[0];
const isFile = location.protocol==='file:';
const linkFor = (id,takeId) => (isFile?'#':'?')+'room='+id+(takeId?'&take='+takeId:'');
function render() {
  drawScene(canvas,room,take[0],assets,{...state,reduced:reduced.checked});
}
function message(text) { status.textContent = text; }

function refreshReview() {
  const record = feedback[key()] || {};
  $('#note').value = record.note || '';
  for(const button of verdictButtons)button.setAttribute('aria-pressed',String(button.dataset.verdict===record.verdict));
  for(const link of roomNav.children){
    const decisions = rooms.find(item => item.id===link.dataset.room).takes
      .map(([id])=>feedback[link.dataset.room+'/'+id]?.verdict).filter(Boolean);
    const tag = link.querySelector('.room-feedback');
    tag.hidden = !decisions.length;
    tag.textContent = decisions.join(' · ');
  }
}
function saveReview(update) {
  const id = key();
  const next = {...feedback[id],...update};
  if(next.note||next.verdict) feedback[id]=next;
  else delete feedback[id];
  try { localStorage.setItem(storageKey,JSON.stringify(feedback)); } catch {}
  refreshReview();
}
function mountRooms() {
  for(const item of rooms){
    const link = document.createElement('a');
    link.href=linkFor(item.id);link.className='room-link';link.dataset.room=item.id;
    const thumbnail=document.createElement('span');
    const [x,y,w,h]=item.crop;
    const scale=Math.max(41/w,35/h);
    thumbnail.className='room-thumbnail';
    thumbnail.style.cssText=`--swatch:${item.color}; background-image:url("${asset(source+'world-building.webp')}");background-size:${1000*scale}px ${1506*scale}px;background-position:${-x*scale+(41-w*scale)*.5}px ${-y*scale+(35-h*scale)*.5}px`;
    const name=document.createElement('span');name.textContent=item.name;
    const tag=document.createElement('small');tag.className='room-feedback';tag.hidden=true;name.append(tag);
    link.append(thumbnail,name);
    link.addEventListener('click',event=>{
      if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      event.preventDefault();navigate(item.id);
    });
    roomNav.append(link);
  }
}
function syncControls() {
  const isPhoto = state.progress>=1;
  const photoLabel=take[0]==='pat'?'MUSEUM PHOTOS':'SOURCE PHOTO '+room.photo;
  sceneLabel.textContent = state.sample?room.work:isPhoto?photoLabel:'PAPER SCENE';
  action.textContent=state.sample?'Back to photo':isPhoto?(room.sample?'Show work sample':'Replay ↻'):'Play take';
  action.hidden = state.playing&&!isPhoto || state.down;
  gesture.textContent=state.sample?'Existing project capture.':isPhoto?(take[0]==='pat'?'Six reference crops from Bob’s museum photos.':'Reference crop from Bob’s original photo set.'):take[2];
  canvas.setAttribute('aria-label',state.sample?room.work+' project capture':isPhoto?(take[0]==='pat'?'Six of Bob’s museum photos':'Bob’s source photo '+room.photo):room.name+' cut-paper scene');
}
function reset() {
  cancelAnimationFrame(frame);
  if(pointer&&canvas.hasPointerCapture(pointer.id))canvas.releasePointerCapture(pointer.id);
  pointer=null;
  restorePlayFocus=false;
  Object.assign(state,{progress:0,playing:false,down:false,preview:false,count:0,sample:false,cursor:{x:.5,y:.47,active:false}});
  syncControls();
  render();
}
async function navigate(id,takeId,push=true) {
  const nextRoom=rooms.find(item=>item.id===id)||defaultRoom;
  const roomChanged=room!==nextRoom || !assets.figure;
  room=nextRoom;
  take=room.takes.find(([candidate])=>candidate===takeId)||room.takes[0];
  if(push)history.pushState(null,'',linkFor(room.id,take[0]));
  document.title=`${room.name} · Bob’s Room Transition Lab`;
  $('#room-name').textContent=room.name;
  $('#destination').textContent=room.work;
  $('#credits').textContent=room.credit || 'Paper study with Bob’s source photo '+room.photo+'.';
  const work=$('#work-sample');
  work.hidden=!room.direct;
  if(room.direct) {
    work.href=asset(room.direct);
    if(work.href.startsWith('data:application/pdf'))work.download='Shen-Ruililin-CV.pdf';
    else work.removeAttribute('download');
    work.textContent=room.link;
  }
  for(const link of roomNav.children){
    if(link.dataset.room!==room.id){
      link.removeAttribute('aria-current');
      continue;
    }
    link.setAttribute('aria-current','page');
    const navRect=roomNav.getBoundingClientRect(), linkRect=link.getBoundingClientRect();
    if(linkRect.right>navRect.right)roomNav.scrollLeft+=linkRect.right-navRect.right+9;
    if(linkRect.left<navRect.left)roomNav.scrollLeft-=navRect.left-linkRect.left+6;
  }
  const takes=$('#takes');
  if(roomChanged||!takes.childElementCount){
    takes.replaceChildren(...room.takes.map(([takeId,title],i)=>{
      const button=document.createElement('button');
      button.className='take';button.type='button';button.dataset.take=takeId;
      const letter=document.createElement('span');letter.textContent=String.fromCharCode(65+i);
      button.append(letter,title);
      button.addEventListener('click',()=>navigate(room.id,takeId));
      return button;
    }));
  }
  for(const button of takes.children)button.setAttribute('aria-pressed',String(button.dataset.take===take[0]));
  refreshReview();
  if(roomChanged) assets={};
  reset();
  if(roomChanged){
    const version=++imageVersion;
    const [sheet,figure,photo,sample,gallery]=await Promise.all([
      world,load(source+`figures/${room.figure}.webp`),load(source+`frames/${room.photo}.jpg`),room.sample?load(source+room.sample):null,
      Promise.all((room.gallery||[]).map(id => load(['81','70'].includes(id)?'media/'+id+'.webp':source+'frames/'+id+'.jpg')))
    ]);
    if(version!==imageVersion)return;
    assets={world:sheet,figure,photo,sample,gallery};
    if(!sheet||!figure||!photo)message('A reference image could not load.');
    render();
  }
}
function fromLocation() {
  const q=new URLSearchParams(isFile?location.hash.slice(1):location.search);
  navigate(q.get('room'),q.get('take'),false);
}
function finish() {
  state.progress=1;
  state.playing=false;
  state.down=false;
  syncControls();
  render();
  message('Source photo revealed.');
  if(restorePlayFocus&&document.activeElement===document.body)action.focus({preventScroll:true});
  restorePlayFocus=false;
}
function playSound() {
  if(!sound.checked||!window.AudioContext)return;
  audio ||= new AudioContext();
  void audio.resume().catch(()=>{});
  const now=audio.currentTime;
  const envelope=audio.createGain();
  envelope.gain.setValueAtTime(.0001,now);
  envelope.gain.exponentialRampToValueAtTime(.055,now+.032);
  envelope.gain.exponentialRampToValueAtTime(.0001,now+.38);
  envelope.connect(audio.destination);
  const chime=audio.createOscillator();
  const pitches=[262,294,330,349,392,440,494,523,587,659,698,784,880];
  chime.frequency.value=pitches[rooms.indexOf(room)];
  chime.connect(envelope);chime.start(now);chime.stop(now+.4);
  const rustle=audio.createBuffer(1,audio.sampleRate*.13,audio.sampleRate);
  const samples=rustle.getChannelData(0);
  for(let i=0;i<samples.length;i++)samples[i]=(Math.random()*2-1)*.14*(1-i/samples.length);
  const source=audio.createBufferSource();
  const filter=audio.createBiquadFilter();
  filter.type='lowpass';filter.frequency.value=1750;
  source.buffer=rustle;source.connect(filter);filter.connect(audio.destination);source.start(now);
}
function animateToPhoto() {
  cancelAnimationFrame(frame);
  if(!assets.photo)return;
  playSound();
  state.playing=true;
  state.down=false;
  const isReduced=reduced.checked;
  if(isReduced)state.progress=.74;
  const start=performance.now(), from=state.progress;
  const duration=isReduced?210:Math.min(2800, Math.max(470, (1-from)*2030/Number($('#speed').value)));
  syncControls();
  const tick=now=>{
    const t=Math.min(1,(now-start)/duration);
    if(t>=1){finish();return;}
    state.progress=from+(1-from)*t;
    render();
    frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);
}
function position(event) {
  const rect=canvas.getBoundingClientRect();
  return {x:Math.min(1,Math.max(0,(event.clientX-rect.left)/rect.width)),
    y:Math.min(1,Math.max(0,(event.clientY-rect.top)/rect.height)),active:true};
}
canvas.addEventListener('pointerdown',event=>{
  if(event.button!==0||pointer||state.playing||state.progress>=1||!assets.photo)return;
  if(reduced.checked){animateToPhoto();return;}
  const variant=take[0];
  canvas.setPointerCapture(event.pointerId);
  state.cursor=position(event);
  const start=performance.now();
  pointer={id:event.pointerId,start,last:state.cursor,dist:0,wasHold:holdVariants.has(variant)};
  state.down=true;
  if(sound.checked&&window.AudioContext){audio ||= new AudioContext();void audio.resume().catch(()=>{});}
  state.preview=true;
  if(pointer.wasHold){
    syncControls();
    const tick=now=>{
      if(!pointer?.wasHold)return;
      const duration=variant==='breath'?2200:1350;
      state.progress=Math.min(.72,(now-start)/duration*.72*Number($('#speed').value));
      state.playing=true;
      render();
      if(state.progress>=.72){pointer.triggered=true;animateToPhoto();return;}
      frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
  } else render();
});
canvas.addEventListener('pointermove',event=>{
  if(reduced.checked||state.progress>=1)return;
  const variant=take[0];
  if(!pointerVariants.has(variant)&&!pointer)return;
  state.cursor=position(event);
  if(pointer&&!pointer.wasHold&&!state.playing&&!stepTargets[variant]){
    const {x,y}=state.cursor;
    const {last}=pointer;
    pointer.dist+=Math.hypot(x-last.x,y-last.y);
    pointer.last=state.cursor;
    const forward=variant==='chain'?Math.max(0,y-.15):pointer.dist;
    state.progress=Math.min(.69,forward*(variant==='tray'?.31:.82));
    if(state.progress>=.69){pointer.triggered=true;animateToPhoto();return;}
  }
  if(!state.playing || pointer) {
    state.preview=true;
    render();
  }
});
canvas.addEventListener('pointerleave',()=>{
  if(!pointer&&!state.playing&&state.progress===0&&!state.count){state.preview=false;render();}
});
function endPointer(event, canceled=false) {
  if(!pointer||pointer.id!==event.pointerId)return;
  const prior=pointer;
  pointer=null;
  state.down=false;
  const variant=take[0];
  if(canceled){reset();return;}
  if(prior.triggered)return;
  if(stepTargets[variant]){
    state.count++;
    if(state.count<stepTargets[variant]){
      syncControls();render();
      message(`${state.count} of ${stepTargets[variant]}`);
      return;
    }
  }
  if(variant==='breath'&&performance.now()-prior.start>210&&state.progress<.69){
    cancelAnimationFrame(frame);
    const from=state.progress,start=performance.now();
    const tick=now=>{
      const t=Math.min(1,(now-start)/320);
      state.progress=from*(1-t)**2;
      render();
      if(t<1)frame=requestAnimationFrame(tick);
      else {reset();message('Bob landed with a thump. Try another breath.');}
    };
    frame=requestAnimationFrame(tick);
    return;
  }
  animateToPhoto();
}
canvas.addEventListener('pointerup',endPointer);
canvas.addEventListener('pointercancel',event=>endPointer(event,true));
action.addEventListener('click',()=>{
  if(state.sample){state.sample=false;syncControls();render();return;}
  if(state.progress>=1&&room.sample&&assets.sample){
    state.sample=true;syncControls();render();return;
  }
  if(state.progress>=1)reset();
  restorePlayFocus=document.activeElement===action;
  animateToPhoto();
});
$('#restart').addEventListener('click',reset);
reduced.addEventListener('change',reset);
$('#speed').addEventListener('input',event=>$('#speed-number').value=Number(event.target.value)+'×');
$('#device').addEventListener('change',event=>{
  $('#mat').dataset.device=event.target.value;
});
for(const button of verdictButtons)button.addEventListener('click',()=>{
  const value=button.dataset.verdict;
  saveReview({verdict:feedback[key()]?.verdict===value?'':value});
  message('Feedback saved for '+take[1]+'.');
});
$('#note').addEventListener('input',event=>{
  const {selectionStart,selectionEnd}=event.target;
  saveReview({note:event.target.value});
  event.target.setSelectionRange(selectionStart,selectionEnd);
});
$('#export').addEventListener('click',()=>{
  const rows=rooms.flatMap(item=>item.takes.flatMap(([id,title])=>{
    const review=feedback[item.id+'/'+id];
    return review?[{room:item.id,take:id,title,verdict:review.verdict||null,note:review.note||''}]:[];
  }));
  const blob=new Blob([JSON.stringify({version:1,reviews:rows},null,2)+'\n'],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download='bobs-room-transition-feedback.json';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  message('Feedback exported.');
});
window.addEventListener('popstate',fromLocation);
new ResizeObserver(render).observe(canvas);
mountRooms();
fromLocation();

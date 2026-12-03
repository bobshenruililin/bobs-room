import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const score = fs.readFileSync(new URL('../v2/scene-music.js', import.meta.url),'utf8');
function launch(saved, allowPlayback = true) {
  const button = () => Object.assign(new EventTarget(), {setAttribute(key,value){this[key]=value;}});
  const toggle = button();
  const group = {dataset:{musicFor:'scene'}, querySelector:()=>toggle};
  const audio = Object.assign(new EventTarget(), {
    paused:true, currentTime:0, starts:0, duration:3,
    async play(){
      if (!allowPlayback) throw Object.assign(new Error(),{name:'NotAllowedError'});
      this.paused=false;this.starts++;
    },
    pause(){this.paused=true;},
  });
  const storage = new Map();
  if(saved)storage.set('bobs-room-sound',saved);
  const window = new EventTarget();
  const document = Object.assign(new EventTarget(),{
    body:{dataset:{}},currentScript:{src:'https://example.com/v2/scene-music.js'},
    querySelectorAll:()=>[group],getElementById:()=>audio,
  });
  vm.runInNewContext(score,{window,document,URL,Event,setTimeout,clearTimeout,
    localStorage:{getItem:key=>storage.get(key)??null,setItem:(key,value)=>storage.set(key,value)},
    sessionStorage:{getItem:()=>null},
  });
  return {score:window.BobScore, document,toggle,audio,storage,permit:()=>{allowPlayback=true;}};
}

test('fresh visitors are muted until a deliberate room gesture, and can mute after a cue ends',()=>{
  const v=launch();
  v.score.select('kitchen');
  assert.equal(v.audio.starts,0);
  assert.equal(v.toggle.textContent,'Sound on');
  assert.equal(v.score.gesture(),true);
  v.score.select('kitchen');
  assert.equal(v.audio.starts,1);
  assert.match(v.audio.src,/kitchen\.mp3$/);
  v.audio.paused=true;
  v.audio.dispatchEvent(new Event('ended'));
  v.toggle.dispatchEvent(new Event('click'));
  v.score.select('train');
  assert.equal(v.audio.starts,1);
  assert.equal(v.storage.get('bobs-room-sound'),'off');
  assert.equal(v.toggle.textContent,'Sound on');
  assert.equal(v.score.gesture(),false);
});

test('a saved mute survives reload and a direct room visit',()=>{
  const v=launch('off');
  v.score.select('meditation');
  assert.equal(v.audio.src,undefined);
  v.toggle.dispatchEvent(new Event('click'));
  assert.equal(v.audio.starts,1);
  assert.match(v.audio.src,/meditation\.mp3$/);
  assert.equal(v.storage.get('bobs-room-sound'),'on');
});

test('blocked autoplay leaves playback available without changing the preference',async()=>{
  const v=launch(null,false);
  v.score.gesture();
  v.score.select('reading');
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(v.toggle.textContent,'Sound on');
  assert.equal(v.storage.has('bobs-room-sound'),false);
  v.permit();
  v.toggle.dispatchEvent(new Event('click'));
  assert.equal(v.audio.starts,1);
  assert.equal(v.score.isEnabled(),true);
  assert.equal(v.storage.has('bobs-room-sound'),false);
});

test('an entrance queued while hidden starts its synchronized drop when shown',async()=>{
  const v=launch('on');
  let drops=0;
  v.document.hidden=true;
  assert.equal(await v.score.playEntrance(()=>drops++),false);
  assert.equal(v.audio.starts,0);
  v.document.hidden=false;
  v.document.dispatchEvent(new Event('visibilitychange'));
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(drops,1);
  assert.match(v.audio.src,/room-arrival\.mp3$/);
});

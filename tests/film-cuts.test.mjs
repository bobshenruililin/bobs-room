import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';
import { plays } from '../v2/theatre/plays.mjs';

const roomFolder = new URL('../docs/redesign/ideation/round3/', import.meta.url);
const availability = JSON.parse(readFileSync(new URL('../round4/films/availability.json', roomFolder)));
const player = readFileSync(new URL('room-films.js', roomFolder), 'utf8');

for (const [shape, width, height] of [['wide',1440,900], ['phone',390,844]]) {
  test('the published and archived Gallery cuts resolve on ' + shape, () => {
    const context = {
      window: {}, innerWidth: width, innerHeight: height,
      matchMedia: () => ({matches:false}), fetch: async () => ({ok:true, json:async()=>availability}),
    };
    vm.runInNewContext(player, context);
    const films = context.window.BobFilms;
    for (const requested of [undefined,'crayon','native','a','b']) {
      const info = films.details('Gallery', availability, requested);
      assert.equal(info.shape, shape);
      assert.deepEqual(Array.from(info.choices), ['crayon','native','a','b']);
      assert.equal(info.active, requested || 'crayon');
      for (const path of [info.src+'.mp4',info.src+'.webm',info.poster]) {
        assert.ok(existsSync(new URL(path, roomFolder)), path);
      }
    }
  });
}

const door = readFileSync(new URL('../../../../v2/door.js', roomFolder), 'utf8');
function visit(id, screen = [1440,900,1]) {
  const video = Object.assign(new EventTarget(), {
    style:{}, play:async()=>{}, pause(){}, load(){}, removeAttribute(name){delete this[name];},
  });
  const skip = new EventTarget();
  const elements = {fv:video,fskip:skip};
  let arrivals=0, timer;
  const context = {
    window:{},document:{getElementById:id=>elements[id]},navigator:{},AbortController,
    BobFilms:{motion:new EventTarget()},innerWidth:screen[0],innerHeight:screen[1],devicePixelRatio:screen[2],
    setTimeout(fn){timer=fn;return 1;},clearTimeout(){timer=null;},
  };
  vm.runInNewContext(door,context);
  const controller=context.window.BobDoor.play(id,()=>arrivals++);
  return {video,skip,controller,arrivals:()=>arrivals,timeout:()=>timer?.()};
}
test('a public film hands off to its project note once',()=>{
  const v=visit('library');
  assert.equal(v.video.src,'../round7/doors/library/wide.mp4');
  v.video.dispatchEvent(new Event('ended'));v.skip.dispatchEvent(new Event('click'));v.timeout();
  assert.equal(v.arrivals(),1);
});
test('the roof plays the full native wide and portrait takes',()=>{
  for (const [shape,screen] of [['wide',[1440,900,1]],['phone',[390,844,3]]]) {
    const v=visit('roof',screen);
    assert.equal(v.video.src,'../round4/films/roof/'+shape+'-a.mp4');
    assert.ok(existsSync(new URL(v.video.src,roomFolder)));
    assert.equal(v.skip.textContent,'Skip to contacts');
    v.video.dispatchEvent(new Event('ended'));
    assert.equal(v.arrivals(),1);
  }
});
test('Darkroom shows the same project note on completion, skip or a stalled download',()=>{
  for (const finish of [v=>v.video.dispatchEvent(new Event('ended')),v=>v.skip.dispatchEvent(new Event('click')),v=>v.timeout()]) {
    const v=visit('darkroom');
    finish(v);
    assert.equal(v.arrivals(),1);
    assert.equal(v.skip.hidden,true);
    v.timeout();
    assert.equal(v.arrivals(),1);
  }
});
test('high-density Side quest uses its 4K cut and leaving cancels pending navigation',()=>{
  const v=visit('gallery',[1440,900,2]);
  assert.equal(v.video.src,'../round7/gallery/wide-4k.mp4');
  v.controller.stop();v.timeout();v.video.dispatchEvent(new Event('ended'));assert.equal(v.arrivals(),0);
});

test('each public room has a score and a way to open its work or a reveal', () => {
  const context = {window:{}, URL, document:{currentScript:{src:'https://example.org/v2/work/destinations.js'}},
    matchMedia:()=>({matches:false}), fetch:async()=>({ok:true,json:async()=>availability})};
  vm.runInNewContext(player,context);
  const destinations = new URL('../../../../v2/work/destinations.js',roomFolder);
  vm.runInNewContext(readFileSync(destinations,'utf8'),context);
  for (const [name, entry] of Object.entries(context.window.BobDestinations.rooms)) {
    const id=context.window.BobFilms.idFor(name);
    assert.ok(id,name);
    assert.ok(existsSync(new URL('../music/rooms/'+id+'.mp3', destinations)),name);
    for (const field of ['title','bridge','action','href']) assert.ok(entry[field], name+' '+field);
    const {actions} = plays[id];
    assert.ok(Object.keys(actions).length, name+' stage actions');
    if (entry.reveal) assert.ok(['print','album','atlas'].includes(actions[entry.reveal]?.type), name+' local reveal');
    else assert.ok(entry.credit, name+' credit');
    for (const action of Object.values(actions)) {
      if (action.type==='print') assert.ok(existsSync(new URL(action.src)), action.alt);
      if (action.type==='door') assert.ok(action.enter, name+' entry label');
    }
    if (entry.preview) assert.ok(existsSync(new URL(entry.preview,destinations)),entry.preview);
  }
});

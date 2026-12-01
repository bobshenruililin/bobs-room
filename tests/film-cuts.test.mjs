import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';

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
  const photo = {complete:true,naturalWidth:1800};
  const print = {hidden:true,querySelector:()=>photo};
  const elements = {fv:video,fskip:skip,'dark-print':print};
  let arrivals=0, timer;
  const context = {
    window:{},document:{getElementById:id=>elements[id]},navigator:{},AbortController,
    BobFilms:{motion:new EventTarget()},innerWidth:screen[0],innerHeight:screen[1],devicePixelRatio:screen[2],
    setTimeout(fn){timer=fn;return 1;},clearTimeout(){timer=null;},
  };
  vm.runInNewContext(door,context);
  const controller=context.window.BobDoor.play(id,()=>arrivals++);
  return {video,skip,print,controller,arrivals:()=>arrivals,timeout:()=>timer?.()};
}
test('a public film opens its destination once without a gesture',()=>{
  const v=visit('library');
  assert.equal(v.video.src,'../round7/doors/library/wide.mp4');
  v.video.dispatchEvent(new Event('ended'));v.skip.dispatchEvent(new Event('click'));v.timeout();
  assert.equal(v.arrivals(),1);
});
test('Darkroom holds the print for one beat and the skip always goes directly to the notebook',()=>{
  const v=visit('darkroom');
  v.video.dispatchEvent(new Event('ended'));
  assert.equal(v.print.hidden,false);assert.equal(v.arrivals(),0);
  v.timeout();assert.equal(v.arrivals(),1);
  const skipped=visit('darkroom');
  skipped.skip.dispatchEvent(new Event('click'));assert.equal(skipped.arrivals(),1);assert.equal(skipped.print.hidden,true);
});
test('high-density Side quest uses its 4K cut and leaving cancels pending navigation',()=>{
  const v=visit('gallery',[1440,900,2]);
  assert.equal(v.video.src,'../round7/gallery/wide-4k.mp4');
  v.controller.stop();v.timeout();v.video.dispatchEvent(new Event('ended'));assert.equal(v.arrivals(),0);
});

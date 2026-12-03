import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { createTurn, TURN } from '../v2/theatre/carryistic.mjs';

test('the shared clock opens unattended evidence and allows an automatic turn', ({mock}) => {
  mock.timers.enable({apis:['setTimeout']});
  const phases=[];
  const story=createTurn({onChange:phase=>phases.push(phase),auto:()=>story.throwLog()});
  story.start();
  mock.timers.tick(TURN.draft*1000);
  mock.timers.tick(TURN.noteHold*1000);
  mock.timers.tick(6500);
  mock.timers.tick(Math.ceil((TURN.end-TURN.release)*1000));
  assert.deepEqual(phases,['draft','note','read','throw','use']);
});

test('Round 11 data keeps the thirteen destinations and the existing project entry points', ()=>{
  const context={URL,window:{},document:{currentScript:{src:''}}};
  for(const file of ['room-stories.js','destinations.js']){
    context.document.currentScript.src='https://example.com/bobs-room/v2/work/'+file;
    vm.runInNewContext(readFileSync(new URL('../v2/work/'+file,import.meta.url),'utf8'),context);
  }
  const {rooms,destinationFor}=context.window.BobDestinations;
  assert.equal(Object.keys(rooms).length,13);
  // The CV interview and Asterwind's chain tug keep their accepted performances.
  assert.equal(Object.values(rooms).filter(room=>room.turn).length,10);
  assert.equal(rooms.Stage.turn,undefined);
  assert.equal(rooms.Gym.turn,undefined);
  assert.equal(new URL(destinationFor('Train')).hash,'#services');
  assert.equal(new URL(destinationFor('Finish line')).hash,'#journey');
  assert.equal(new URL(destinationFor('Reading room')).hash,'#compare');
  assert.match(destinationFor('Stage'),/\.pdf$/);
  assert.match(destinationFor('Meditation'),/\/bobs-room\/original\.html$/);
  assert.match(destinationFor('Balcony'),/\/bobs-room\/v2\/work\/travel-notes\.html$/);
  assert.equal(rooms.Kitchen.turn.links[0].href,'mailto:bobshenruililin@gmail.com?subject=Save%20me%20a%20taste');
  assert.doesNotMatch(JSON.stringify(rooms.Kitchen),/Eating Simulator/i);
});

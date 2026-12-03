import assert from 'node:assert/strict';
import test from 'node:test';
import { createTurn, TURN, works } from '../v2/theatre/carryistic.mjs';

test('the note can be opened early and the ray links wait for the throw', ({mock}) => {
  mock.timers.enable({apis:['setTimeout']});
  const phases=[];
  const story=createTurn({onChange:phase=>phases.push(phase), now:()=>0});
  story.start();
  assert.equal(story.throwLog(),false);
  mock.timers.tick(TURN.draft*1000);
  assert.equal(story.read(),true);
  assert.equal(story.throwLog(),true);
  assert.equal(story.phase(),'throw');
  mock.timers.tick(Math.ceil((TURN.end-TURN.release)*1000));
  assert.deepEqual(phases,['draft','note','read','throw','use']);
  assert.deepEqual(story.sample(0),{time:TURN.end,moving:false});
});

test('the note opens on its own and closing cancels pending effects', ({mock}) => {
  mock.timers.enable({apis:['setTimeout']});
  const phases=[];
  const story=createTurn({onChange:phase=>phases.push(phase)});
  story.start();
  mock.timers.tick(TURN.draft*1000);
  mock.timers.tick(TURN.noteHold*1000);
  assert.equal(story.phase(),'read');
  story.replay();
  story.destroy();
  mock.timers.tick(20000);
  assert.deepEqual(phases,['draft','note','read','draft']);
});

test('the use state has fifteen distinct Carryistic work links', () => {
  const story=createTurn({atEnd:true,still:true,onChange:()=>{}});
  story.start();
  assert.equal(story.phase(),'use');
  assert.equal(works.length,15);
  assert.equal(new Set(works.map(work=>work.href)).size,15);
  for (const {id,href} of works) assert.equal(href,`https://carryistic.vercel.app/#${id}`);
});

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
    for (const requested of [undefined,'native','a','b']) {
      const info = films.details('Gallery', availability, requested);
      assert.equal(info.shape, shape);
      assert.deepEqual(Array.from(info.choices), ['native','a','b']);
      assert.equal(info.active, requested || 'native');
      for (const path of [info.src+'.mp4',info.src+'.webm',info.poster]) {
        assert.ok(existsSync(new URL(path, roomFolder)), path);
      }
    }
  });
}

import assert from 'node:assert/strict';
import test from 'node:test';
import { analyze } from './rules.mjs';

test('separates forced marks, ambiguous completions and contradictory marks', () => {
  assert.deepEqual(analyze({pattern:'???????',runs:[3,3]}),{count:1,forced:'###.###',examples:['###.###']});
  assert.equal(analyze({pattern:'##.????',runs:[3,3]}).count,0);
  assert.equal(analyze({pattern:'????????????',runs:[2,1,2]}).count,56);
  assert.throws(() => analyze({pattern:'???',runs:[1, ,1]}), /Invalid row or clue/);
});

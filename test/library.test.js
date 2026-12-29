import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BODY_PARTS, POSITIONS, createSearch } from '../js/search.js';
import { shapesToSvg } from '../js/drawings.js';
import { Store, buildStarter } from '../js/store.js';

const read = (name) => JSON.parse(readFileSync(new URL('../data/' + name, import.meta.url), 'utf8'));
const moves = read('moves.json');
const drawings = read('drawings.json');
const starter = read('starter.json');
const search = createSearch(moves);

test('there are 200 moves, each with its own id, tips and a drawing', () => {
  assert.equal(moves.length, 200);
  assert.equal(new Set(moves.map((move) => move.id)).size, 200);
  for (const move of moves) {
    assert.ok(move.cues.length > 0, move.id);
    assert.ok(POSITIONS[move.pos], move.id);
    assert.ok(move.parts.length && move.parts.every((part) => BODY_PARTS[part]), move.id);
    assert.ok(move.pic ? drawings[move.pic] : move.art, move.id);
  }
});

test('every drawing string turns into clean SVG', () => {
  for (const move of moves.filter((m) => m.art)) {
    assert.doesNotMatch(shapesToSvg(move.art), /NaN|undefined|Infinity/, move.id);
  }
});

test('everyday words find the right moves', () => {
  const stretches = search('back stretch');
  assert.ok(stretches.length > 5);
  assert.ok(stretches.every((move) => move.type === 'stretch'));
  assert.ok(search('butt band').every((move) => move.type === 'band'));
  assert.ok(search('butt').length > 5);
  assert.ok(!search('butt').some((move) => move.id === 'butterfly'));
  assert.ok(search('back of the thigh').some((move) => move.id === 'romanian-deadlift'));
});

test('one typo is forgiven, nonsense is not', () => {
  assert.deepEqual(search('hamstirng'), search('hamstring'));
  assert.deepEqual(search('xylophone'), []);
});

test('"no floor" works as words and as a filter', () => {
  const typed = search('back no floor');
  assert.ok(typed.length && typed.every((move) => move.pos !== 'floor'));
  assert.deepEqual(typed, search('back', { noFloor: true }));
});

// ---- saving

const memory = (initial = {}) => {
  const values = { ...initial };
  return { values, getItem: (key) => values[key] ?? null, setItem: (key, value) => (values[key] = value) };
};

test('the sample routines only use moves that exist', () => {
  const { people, exercises } = buildStarter(starter, moves);
  assert.equal(people.length, starter.people.length);
  assert.ok(Object.keys(exercises).length > 0);
});

test('changes are still there after a reload, and can be reset', () => {
  const storage = memory();
  const open = () => new Store({ starter, moves, storage });
  const store = open();
  const before = store.routine('sam', 'desk').length;
  assert.equal(
    store.add(
      moves.find((move) => move.id === 'sphinx'),
      'sam',
      'desk',
    ),
    '',
  );
  assert.equal(store.update('sam/desk/sphinx', { sets: 7 }), '');

  const again = open();
  assert.equal(again.routine('sam', 'desk').length, before + 1);
  assert.equal(again.routine('sam', 'desk').at(-1).sets, 7);
  again.remove('sam/desk/sphinx');
  assert.equal(open().routine('sam', 'desk').length, before);
  again.update('sam/desk/chin-tuck', { on: false });
  again.resetToSamples();
  assert.equal(open().get('sam/desk/chin-tuck').on, true);
});

test('a full or blocked browser store gives a message and keeps the old routine', () => {
  const storage = {
    getItem: () => null,
    setItem: () => {
      throw new Error('full');
    },
  };
  const store = new Store({ starter, moves, storage });
  const before = store.routine('alex', 'morning').length;
  assert.match(store.remove('alex/morning/toe-touch'), /didn’t save/);
  assert.equal(store.routine('alex', 'morning').length, before);
});

test('damaged saved data falls back to the samples', () => {
  const storage = memory({ 'liquid-motion-data-v1': '{"people":' });
  assert.equal(new Store({ starter, moves, storage }).people.length, 2);
});

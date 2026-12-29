import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dayKey, goalOf, isStrength, weekOf } from '../js/week.js';
import { Store } from '../js/store.js';

const read = (name) => JSON.parse(readFileSync(new URL('../data/' + name, import.meta.url), 'utf8'));
const moves = read('moves.json');
const starter = read('starter.json');
const movesById = new Map(moves.map((move) => [move.id, move]));

const memory = () => {
  const values = {};
  return { getItem: (key) => values[key] ?? null, setItem: (key, value) => (values[key] = value) };
};

test('a day is named by local time, even just before midnight', () => {
  assert.equal(dayKey(new Date(2026, 0, 5, 23, 59)), '2026-01-05');
  assert.equal(dayKey(new Date(2026, 0, 6, 0, 0)), '2026-01-06');
});

test('the week runs Sunday to Saturday, also across a new year', () => {
  const week = weekOf(new Date(2026, 11, 29, 2, 30)).map(dayKey); // a Tuesday
  assert.deepEqual([week[0], week[2], week[6]], ['2026-12-27', '2026-12-29', '2027-01-02']);
});

test('the goal stays between one and three', () => {
  assert.deepEqual(
    [undefined, 0, 2, 9, 'x'].map((goal) => goalOf({ goal })),
    [1, 1, 2, 3, 1],
  );
});

test('a routine is strength when most of its moves are', () => {
  const pick = (type) => moves.find((move) => move.type === type).id;
  const routine = (...types) => types.map((type) => ({ move: pick(type), on: true }));
  assert.equal(isStrength(routine('stretch', 'stretch', 'dumbbell'), movesById), false);
  assert.equal(isStrength(routine('band', 'stretch', 'dumbbell'), movesById), true);
  assert.equal(isStrength([], movesById), false);
});

test('days and goals are saved per person, and survive adding and removing a routine', () => {
  const storage = memory();
  const open = () => new Store({ starter, moves, storage });
  const store = open();
  const day = '2026-12-29';
  assert.deepEqual(store.day('sam', day), { stretches: 0, strength: false });
  assert.equal(store.setDay('sam', day, { stretches: 2, strength: true }), '');
  assert.equal(store.setGoal('sam', 3), '');

  const [program] = read('programs.json')[0].programs;
  store.addProgram(program, 'sam');
  store.removeRoutine('sam', 'program-' + program.id);

  assert.deepEqual(open().day('sam', day), { stretches: 2, strength: true });
  assert.equal(open().day('alex', day).stretches, 0);
  assert.equal(open().people.find((person) => person.id === 'sam').goal, 3);

  store.resetToSamples();
  assert.equal(open().day('sam', day).stretches, 0);
});

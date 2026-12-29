import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildSteps, cleanExercise } from '../js/plan.js';
import { Store, programRoutineId } from '../js/store.js';

const read = (name) => JSON.parse(readFileSync(new URL('../data/' + name, import.meta.url), 'utf8'));
const moves = read('moves.json');
const byId = new Map(moves.map((move) => [move.id, move]));
const programs = read('programs.json').flatMap((group) => group.programs);

test('every ready-made routine uses real stretches, each once', () => {
  assert.equal(new Set(programs.map((program) => program.id)).size, programs.length);
  for (const program of programs) {
    assert.equal(new Set(program.moves).size, program.moves.length, program.name);
    for (const id of program.moves) assert.equal(byId.get(id)?.type, 'stretch', `${program.name}: ${id}`);
  }
});

test('every ready-made routine takes 10 minutes, give or take 30 seconds', () => {
  for (const program of programs) {
    const steps = buildSteps(program.moves.map((id) => cleanExercise(byId.get(id))));
    const seconds = steps.reduce((total, step) => total + step.secs, 0);
    assert.ok(Math.abs(seconds - 600) <= 30, `${program.name} takes ${seconds} seconds`);
  }
});

test('routines that promise a place keep to it', () => {
  const positions = (id) => programs.find((program) => program.id === id).moves.map((move) => byId.get(move).pos);
  for (const id of ['wake-up', 'hips-standing', 'before-a-walk-or-run', 'after-a-walk-or-run', 'whole-body-standing'])
    assert.ok(
      positions(id).every((pos) => pos === 'stand'),
      id,
    );
  assert.ok(positions('before-getting-up').every((pos) => pos === 'bed'));
  assert.ok(positions('desk-break').every((pos) => pos === 'seat'));
  assert.ok(positions('whole-body-floor').every((pos) => pos === 'floor'));
});

test('a ready-made routine can be added, removed and brought back', () => {
  const values = {};
  const storage = { getItem: (key) => values[key] ?? null, setItem: (key, value) => (values[key] = value) };
  const store = new Store({ starter: read('starter.json'), moves, storage });
  const program = programs[0];
  const id = programRoutineId(program);
  const samples = store.copy();

  assert.equal(store.addProgram(program, 'sam'), '');
  assert.deepEqual(
    store.routine('sam', id).map((exercise) => exercise.move),
    program.moves,
  );
  assert.equal(store.people.find((p) => p.id === 'alex').routines.length, 2, 'only added for one person');

  const added = store.copy();
  store.removeRoutine('sam', id);
  assert.deepEqual(store.copy(), samples);
  store.restore(added);
  assert.equal(store.routine('sam', id).length, program.moves.length);
});

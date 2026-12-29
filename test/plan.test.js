import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildSteps, cleanExercise, describeDose } from '../js/plan.js';

const make = (fields) => cleanExercise({ id: 'x', name: 'Test', sets: 2, secs: 30, rest: 5, ...fields });
const outline = (steps) => steps.map((step) => [step.kind, step.set, step.side, step.secs].join(' ').trim());

test('sides alternate by default', () => {
  assert.deepEqual(outline(buildSteps([make({ sides: true })])), [
    'prep 1  10',
    'work 1 Left side 30',
    'switch 1 Right side 5',
    'work 1 Right side 30',
    'rest 2 Left side 5',
    'work 2 Left side 30',
    'switch 2 Right side 5',
    'work 2 Right side 30',
  ]);
});

test('"bySide" finishes one side before the other', () => {
  const steps = buildSteps([make({ sides: true, bySide: true, switch: 12 })]);
  assert.deepEqual(outline(steps), [
    'prep 1  10',
    'work 1 Left side 30',
    'rest 2 Left side 5',
    'work 2 Left side 30',
    'switch 1 Right side 12',
    'work 1 Right side 30',
    'rest 2 Right side 5',
    'work 2 Right side 30',
  ]);
});

test('exercises that are turned off are left out', () => {
  assert.equal(buildSteps([make({ on: false })]).length, 0);
});

test('a weighted exercise gets its rest before the next one starts', () => {
  const steps = buildSteps([make({}), make({ id: 'y', reps: '8-12', rest: 45 })]);
  assert.equal(steps.filter((step) => step.kind === 'prep')[1].secs, 45);
});

test('bad values are replaced or kept in range', () => {
  const exercise = cleanExercise({ sets: 'lots', secs: -4, rest: 1e9, cues: 'not a list' });
  assert.deepEqual([exercise.sets, exercise.secs, exercise.rest, exercise.cues], [3, 5, 600, []]);
});

test('the dose reads like a sentence', () => {
  assert.equal(describeDose(make({ sides: true, reps: '8-12', weight: '10 lb' })), '2 × 8-12 reps per side, 10 lb');
  assert.equal(describeDose(make({ unit: 'rep' })), '2 × 30 sec hold');
});

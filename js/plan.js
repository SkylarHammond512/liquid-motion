// Turns a routine into a flat list of timed steps. No page code in here, so it can be tested on its own.
//
// Step kinds:
//   prep    get ready for a new exercise
//   work    do the exercise
//   rest    pause between two sets
//   switch  change to the other side

import { clampNumber } from './util.js';

const text = (value) => (value ? String(value) : '');

// Fills in defaults and drops impossible values, so the timer never has to check them.
export function cleanExercise(raw) {
  return {
    ...raw,
    id: String(raw.id ?? ''),
    name: String(raw.name ?? 'Exercise'),
    feel: text(raw.feel),
    sets: Math.round(clampNumber(raw.sets, 3, 1, 20)),
    secs: clampNumber(raw.secs, 30, 5, 600),
    rest: clampNumber(raw.rest, 0, 0, 600),
    order: clampNumber(raw.order, 0, -1e6, 1e6),
    prep: clampNumber(raw.prep, 10, 0, 120),
    switch: clampNumber(raw.switch, 0, 0, 120),
    reps: text(raw.reps),
    weight: text(raw.weight),
    per: text(raw.per),
    say: text(raw.say),
    on: raw.on !== false,
    labels: Array.isArray(raw.labels) ? raw.labels.map(String) : [],
    cues: Array.isArray(raw.cues) ? raw.cues.map(String) : [],
  };
}

export function buildSteps(exercises) {
  const steps = [];
  exercises
    .filter((exercise) => exercise.on)
    .forEach((exercise, position) => {
      steps.push({ kind: 'prep', exercise, set: 1, side: '', secs: prepSeconds(exercise, position === 0) });

      const holds = holdOrder(exercise);
      holds.forEach(({ set, side }, i) => {
        if (i > 0) {
          const pause = pauseBetween(exercise, holds[i - 1], holds[i]);
          if (pause.secs) steps.push({ ...pause, exercise, set, side });
        }
        steps.push({ kind: 'work', exercise, set, side, secs: exercise.secs });
      });
    });
  return steps;
}

function prepSeconds(exercise, isFirst) {
  if (isFirst) return Math.max(10, Math.min(exercise.prep, 15));
  return Math.max(10, exercise.prep, exercise.reps ? exercise.rest : 0);
}

// Most exercises alternate: left, right, left, right.
// "bySide" ones finish every set on one side first, so a towel or band is only set up once.
function holdOrder(exercise) {
  const sides = exercise.labels.length ? exercise.labels : exercise.sides ? ['Left side', 'Right side'] : [''];
  const sets = Array.from({ length: exercise.sets }, (_, i) => i + 1);
  return exercise.bySide
    ? sides.flatMap((side) => sets.map((set) => ({ set, side })))
    : sets.flatMap((set) => sides.map((side) => ({ set, side })));
}

function pauseBetween(exercise, before, after) {
  const changesSide = after.side !== before.side && (exercise.bySide || after.set === before.set);
  if (!changesSide) return { kind: 'rest', secs: exercise.rest };
  return { kind: 'switch', secs: exercise.switch || (exercise.reps ? 10 : 5) };
}

// Names a step in a way that survives a reload or an edit to the routine.
export const stepKey = (step) => [step.exercise.id, step.kind, step.set, step.side].join('|');

// "3 × 8-12 reps per side, 10 lb each hand"
export function describeDose(exercise) {
  const amount = exercise.reps
    ? exercise.reps + ' reps'
    : exercise.secs + ' sec' + (exercise.unit === 'rep' ? ' hold' : '');
  const sides = exercise.per ? ' ' + exercise.per : exercise.sides ? ' per side' : '';
  return [exercise.sets + ' × ' + amount + sides, exercise.weight].filter(Boolean).join(', ');
}

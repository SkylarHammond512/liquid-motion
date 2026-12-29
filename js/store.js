// People, routines and exercises, saved in this browser with localStorage. Nothing is sent anywhere.

import { cleanExercise } from './plan.js';

const DATA_KEY = 'liquid-motion-data-v1';

// Fields a routine keeps its own copy of, so editing a routine never changes the library.
const COPIED = 'name feel cues sets secs rest reps weight sides bySide switch unit per labels say'.split(' ');

export const programRoutineId = (program) => 'program-' + program.id;
export const exerciseId = (person, routine, moveId) => [person, routine, moveId].join('/');

function fromLibrary(move, person, routine, order) {
  const exercise = {
    id: exerciseId(person, routine, move.id),
    person,
    routine,
    move: move.id,
    pic: move.pic || move.id,
    order,
    on: true,
  };
  for (const field of COPIED) if (move[field] != null) exercise[field] = move[field];
  return exercise;
}

// data/starter.json lists library ids. This turns them into full routines.
export function buildStarter(starter, moves) {
  const byId = new Map(moves.map((move) => [move.id, move]));
  const people = [];
  const exercises = {};
  for (const { routines, ...person } of starter.people) {
    people.push({ ...person, routines: routines.map(({ moves: _, ...routine }) => routine) });
    for (const routine of routines)
      routine.moves.forEach((id, i) => {
        const move = byId.get(id);
        if (!move) throw new Error(`starter.json: there is no move called "${id}"`);
        const exercise = fromLibrary(move, person.id, routine.id, (i + 1) * 10);
        exercises[exercise.id] = exercise;
      });
  }
  return { people, exercises };
}

export class Store {
  #data;
  #starter;
  #moves;
  #storage;
  #onChange;

  constructor({ starter, moves, storage, onChange }) {
    this.#starter = () => buildStarter(starter, moves);
    this.#moves = new Map(moves.map((move) => [move.id, move]));
    this.#storage = storage;
    this.#onChange = onChange;
    this.reload();
  }

  reload() {
    let saved;
    try {
      saved = JSON.parse(this.#storage.getItem(DATA_KEY));
    } catch {}
    this.#data = Array.isArray(saved?.people) && saved.exercises ? saved : this.#starter();
  }

  get people() {
    return this.#data.people;
  }
  routine(person, routine) {
    return Object.values(this.#data.exercises)
      .filter((exercise) => exercise.person === person && exercise.routine === routine)
      .map(cleanExercise)
      .sort((a, b) => a.order - b.order);
  }
  get(id) {
    return this.#data.exercises[id];
  }
  // What was finished on a day like "2026-12-29".
  day(person, day) {
    return this.#data.days?.[person + '/' + day] || { stretches: 0, strength: false };
  }

  // The methods below return '' when saved, or a message to show.
  add(move, person, routine) {
    const last = this.routine(person, routine).at(-1)?.order || 0;
    return this.put(fromLibrary(move, person, routine, last + 10));
  }
  put(exercise) {
    return this.#save({ ...this.#data, exercises: { ...this.#data.exercises, [exercise.id]: exercise } });
  }
  update(id, changes) {
    return this.put({ ...this.get(id), ...changes });
  }
  remove(id) {
    const { [id]: _, ...exercises } = this.#data.exercises;
    return this.#save({ ...this.#data, exercises });
  }

  // "program" is one entry from data/programs.json.
  addProgram(program, person) {
    const routine = { id: programRoutineId(program), name: program.name, when: program.goal, program: program.id };
    const exercises = { ...this.#data.exercises };
    program.moves.forEach((id, i) => {
      const exercise = fromLibrary(this.#moves.get(id), person, routine.id, (i + 1) * 10);
      exercises[exercise.id] = exercise;
    });
    const people = this.people.map((p) => (p.id === person ? { ...p, routines: [...p.routines, routine] } : p));
    return this.#save({ ...this.#data, people, exercises });
  }
  removeRoutine(person, routine) {
    const kept = Object.entries(this.#data.exercises).filter(([, e]) => e.person !== person || e.routine !== routine);
    const people = this.people.map((p) =>
      p.id === person ? { ...p, routines: p.routines.filter((r) => r.id !== routine) } : p,
    );
    return this.#save({ ...this.#data, people, exercises: Object.fromEntries(kept) });
  }

  setDay(person, day, done) {
    return this.#save({ ...this.#data, days: { ...this.#data.days, [person + '/' + day]: done } });
  }
  setGoal(person, goal) {
    const people = this.people.map((p) => (p.id === person ? { ...p, goal } : p));
    return this.#save({ ...this.#data, people });
  }

  // For Undo: keep what copy() returns, and hand it back to restore().
  copy() {
    return this.#data;
  }
  restore(data) {
    return this.#save(data);
  }
  resetToSamples() {
    return this.#save(this.#starter());
  }

  #save(data) {
    try {
      this.#storage.setItem(DATA_KEY, JSON.stringify(data));
    } catch {
      return 'Your browser didn’t save that. It may be full, or blocking saved data for this page.';
    }
    this.#data = data;
    this.#onChange?.();
    return '';
  }
}

// Ready-made 10-minute stretch routines, picked by what you want. The list itself is data/programs.json.

import { byId, el } from './util.js';
import { buildSteps, cleanExercise } from './plan.js';
import { programRoutineId } from './store.js';
import { showToast } from './toast.js';

const PLACES = { stand: 'standing', seat: 'sitting', bed: 'lying down', floor: 'on the floor' };

const dialog = byId('programs');

// Worked out from the same steps the timer uses, so it can't disagree with the clock.
export function programSeconds(program, movesById) {
  const steps = buildSteps(program.moves.map((id) => cleanExercise(movesById.get(id))));
  return steps.reduce((total, step) => total + step.secs, 0);
}

// "Standing, on the floor. Uses a wall, a chair."
export function programNeeds(program, movesById) {
  const moves = program.moves.map((id) => movesById.get(id));
  const places = Object.keys(PLACES).filter((place) => moves.some((move) => move.pos === place));
  const gear = new Set(
    moves.flatMap((move) => (move.pos === 'bed' ? move.gear.filter((g) => g !== 'Bed') : move.gear)),
  );
  const where = places.map((place) => PLACES[place]).join(', ');
  const uses = [...gear].map((item) => 'a ' + item.toLowerCase()).join(', ');
  return where[0].toUpperCase() + where.slice(1) + '.' + (uses ? ` Uses ${uses}.` : ' No equipment.');
}

export function setUpPrograms({ store, moves, groups, onOpen }) {
  const movesById = new Map(moves.map((move) => [move.id, move]));
  let personId = '';
  const person = () => store.people.find((p) => p.id === personId);
  const alreadyHas = (program) => person().routines.some((r) => r.id === programRoutineId(program));

  function use(program) {
    const before = store.copy();
    const isNew = !alreadyHas(program);
    const problem = isNew ? store.addProgram(program, personId) : '';
    if (problem) return showToast(problem);
    dialog.close();
    onOpen(personId, programRoutineId(program));
    scrollTo({ top: 0 });
    if (isNew) showToast(`${program.name} added to ${person().name}’s routines.`, () => store.restore(before));
  }

  function row(program) {
    const details = el('div', 'details');
    const list = el('ul');
    list.append(...program.moves.map((id) => el('li', '', movesById.get(id).name)));
    details.append(list);
    details.hidden = true;

    const expand = el('button', 'pick');
    expand.append(
      el('b', '', program.name),
      el('span', 'feel', program.goal),
      el(
        'small',
        '',
        `${Math.round(programSeconds(program, movesById) / 60)} min. ${programNeeds(program, movesById)}`,
      ),
    );
    expand.setAttribute('aria-expanded', 'false');
    expand.onclick = () => {
      details.hidden = !details.hidden;
      expand.setAttribute('aria-expanded', String(!details.hidden));
    };

    const action = el('button', 'action', alreadyHas(program) ? 'Open' : 'Add');
    action.setAttribute('aria-label', `${action.textContent} ${program.name}`);
    action.onclick = () => use(program);

    const top = el('div', 'row-top');
    top.append(expand, action);
    const item = el('li');
    item.append(top, details);
    return item;
  }

  byId('programs-done').onclick = () => dialog.close();

  return {
    open(newPersonId) {
      personId = newPersonId;
      byId('programs-list').replaceChildren(
        ...groups.flatMap(({ group, programs }) => {
          const list = el('ul', 'programs');
          list.append(...programs.map(row));
          return [el('h3', '', group), list];
        }),
      );
      dialog.showModal();
      dialog.scrollTop = 0;
    },
  };
}

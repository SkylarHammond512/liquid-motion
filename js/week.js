// The seven circles under the timer: one per day, filling up as you finish stretch routines.

import { byId, clampNumber, el } from './util.js';

const HOW_OFTEN = ['', 'once', 'twice', 'three times'];

export const goalOf = (person) => Math.round(clampNumber(person?.goal, 1, 1, 3));

// The day where you are, as "2026-12-29". toISOString() would give the day in London.
export function dayKey(date) {
  const two = (number) => String(number).padStart(2, '0');
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}

// Sunday to Saturday of the week that "now" is in.
export function weekOf(now) {
  return Array.from(
    { length: 7 },
    (_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() + i),
  );
}

// A routine counts as strength when more than half of its moves are.
export function isStrength(exercises, movesById) {
  const on = exercises.filter((exercise) => exercise.on);
  const strong = on.filter((exercise) => (movesById.get(exercise.move)?.type || 'stretch') !== 'stretch');
  return strong.length * 2 > on.length;
}

export function setUpWeek({ store, moves, getPerson, onProblem, now = () => new Date() }) {
  const movesById = new Map(moves.map((move) => [move.id, move]));
  const save = (problem) => problem && onProblem(problem);

  // Tapping a day counts one more stretch. Tapping a full day empties it.
  function tap(key) {
    const person = getPerson();
    const day = store.day(person.id, key);
    save(store.setDay(person.id, key, { ...day, stretches: day.stretches >= goalOf(person) ? 0 : day.stretches + 1 }));
  }

  const circles = [...'SMTWTFS'].map((letter) => {
    const button = el('button', '', letter);
    button.append(el('span', 'circle'), el('span', 'dot'));
    button.onclick = () => tap(button.dataset.day);
    return button;
  });
  byId('week').append(...circles);

  byId('goal').onclick = () => {
    const person = getPerson();
    save(store.setGoal(person.id, (goalOf(person) % 3) + 1));
  };

  return {
    show() {
      const person = getPerson();
      byId('week').hidden = byId('goal').hidden = !person;
      if (!person) return;
      const goal = goalOf(person);
      byId('goal').textContent = `Goal: ${HOW_OFTEN[goal]} a day`;
      byId('goal').setAttribute('aria-label', `Goal: ${HOW_OFTEN[goal]} a day. Tap to change.`);

      const today = dayKey(now());
      weekOf(now()).forEach((date, i) => {
        const key = dayKey(date);
        const { stretches, strength } = store.day(person.id, key);
        const count = Math.min(stretches, goal);
        const button = circles[i];
        button.dataset.day = key;
        button.disabled = key > today;
        button.classList.toggle('today', key === today);
        button.classList.toggle('strength', strength);
        const [circle] = button.children;
        circle.style.setProperty('--full', Math.round((100 * count) / goal) + '%');
        circle.textContent = count === goal ? '✓' : '';
        const name = date.toLocaleDateString('en-US', { weekday: 'long' });
        button.setAttribute('aria-label', `${name}, ${count} of ${goal} done${strength ? ', strength done' : ''}`);
      });
    },

    // Call when a routine ends.
    finished(exercises) {
      const person = getPerson();
      const key = dayKey(now());
      const day = store.day(person.id, key);
      const strength = isStrength(exercises, movesById);
      save(store.setDay(person.id, key, strength ? { ...day, strength } : { ...day, stretches: day.stretches + 1 }));
    },

    todayText(exercises) {
      const { stretches } = store.day(getPerson().id, dayKey(now()));
      const goal = goalOf(getPerson());
      if (isStrength(exercises, movesById) || !stretches) return 'Press Restart to go again.';
      return stretches >= goal ? 'Your stretches are done for today.' : `${stretches} of ${goal} for today.`;
    },
  };
}

// The box behind each Edit button: change the numbers, turn an exercise off, or remove it.

import { byId } from './util.js';
import { showToast } from './toast.js';

const dialog = byId('edit');
const error = byId('edit-error');
const removeButton = byId('edit-remove');
const NUMBERS = [
  ['sets', 1, 20, 'Sets'],
  ['secs', 5, 600, 'Seconds'],
  ['rest', 0, 600, 'Rest'],
];
const field = (name) => byId('edit-' + name);

export function setUpEditDialog(store) {
  let exercise;
  let askedToRemove = false;

  const askToRemove = (asked) => {
    askedToRemove = asked;
    removeButton.textContent = asked ? 'Tap again to remove it' : 'Remove from routine';
  };

  byId('edit-cancel').onclick = () => dialog.close();

  removeButton.onclick = () => {
    if (!askedToRemove) return askToRemove(true);
    dialog.close();
    removeWithUndo(store, exercise.id);
  };

  byId('edit-form').onsubmit = (event) => {
    event.preventDefault();
    const changes = {
      reps: field('reps').value.trim(),
      weight: field('weight').value.trim(),
      on: field('on').checked,
    };
    for (const [name, min, max, label] of NUMBERS) {
      const typed = field(name).value;
      const number = Number(typed);
      if (typed === '' || !Number.isInteger(number) || number < min || number > max) {
        error.textContent = `${label} must be a whole number from ${min} to ${max}.`;
        return;
      }
      changes[name] = number;
    }
    error.textContent = store.update(exercise.id, changes);
    if (!error.textContent) dialog.close();
  };

  return function openEditDialog(target) {
    exercise = target;
    byId('edit-title').textContent = exercise.name;
    for (const name of ['sets', 'secs', 'rest', 'reps', 'weight']) field(name).value = exercise[name];
    field('on').checked = exercise.on;
    error.textContent = '';
    askToRemove(false);
    dialog.showModal();
  };
}

export function removeWithUndo(store, id) {
  const saved = store.get(id);
  if (!saved) return;
  const problem = store.remove(id);
  showToast(problem || `${saved.name} removed.`, problem ? null : () => store.put(saved));
}

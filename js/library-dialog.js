// The searchable list of 200 moves, and the buttons that add them to a routine.

import { byId, capitalize, el } from './util.js';
import { cleanExercise, describeDose } from './plan.js';
import { smallDrawing } from './drawings.js';
import { BODY_PARTS, POSITIONS, createSearch } from './search.js';
import { exerciseId } from './store.js';
import { hideToast, showToast } from './toast.js';
import { removeWithUndo } from './edit-dialog.js';

const PAGE_SIZE = 24;
const dialog = byId('library');
const list = byId('library-list');
const moreButton = byId('library-more');

export function setUpLibrary({ store, moves, filters, onFiltersChanged }) {
  const search = createSearch(moves);
  const target = { person: '', routine: '' };
  const rows = new Map(); // move id -> the parts of its row that change
  let query = '';
  let found = [];
  let shown = 0;
  let typingTimer;

  for (const [value, { label }] of Object.entries(BODY_PARTS)) byId('library-part').append(option(label, value));

  const person = () => store.people.find((p) => p.id === target.person);
  const routine = () => person()?.routines.find((r) => r.id === target.routine);

  function fillTarget() {
    byId('library-person').replaceChildren(...store.people.map((p) => option(p.name, p.id)));
    byId('library-person').value = target.person;
    if (!routine()) target.routine = person()?.routines[0]?.id || '';
    byId('library-routine').replaceChildren(...(person()?.routines || []).map((r) => option(r.name, r.id)));
    byId('library-routine').value = target.routine;
  }

  // ---- one row

  function createRow(move) {
    const gear = move.gear.filter((item) => item !== 'Bed' || move.pos === 'stand');
    const info = el('span');
    info.append(
      el('b', '', move.name),
      el('span', 'feel', capitalize(move.feel)),
      el('small', '', POSITIONS[move.pos].label + (gear.length ? ', ' + gear.join(', ').toLowerCase() : '')),
    );

    const details = el('div', 'details');
    const exercise = cleanExercise(move);
    const cues = el('ul');
    cues.append(...exercise.cues.map((cue) => el('li', '', cue)));
    details.append(cues, el('p', '', `${describeDose(exercise)}. Rest ${exercise.rest} sec.`));
    details.hidden = true;

    const expand = el('button', 'pick');
    expand.append(smallDrawing(move.pic || move.id), info);
    expand.setAttribute('aria-expanded', 'false');
    expand.onclick = () => {
      details.hidden = !details.hidden;
      expand.setAttribute('aria-expanded', String(!details.hidden));
    };

    const action = el('button', 'action');
    action.onclick = () => toggle(move);

    const top = el('div', 'row-top');
    top.append(expand, action);
    const item = el('li');
    item.append(top, details);
    rows.set(move.id, { move, action, info });
    return item;
  }

  const inRoutine = (move) => store.get(exerciseId(target.person, target.routine, move.id));

  function refreshRow({ move, action, info }) {
    const added = inRoutine(move);
    action.textContent = !added ? 'Add' : added.on ? 'Remove' : 'Turn on';
    action.classList.toggle('added', !!added?.on);
    action.setAttribute('aria-label', `${action.textContent} ${move.name}`);
    info.querySelector('.status')?.remove();
    if (added) info.append(el('small', 'status', added.on ? 'In this routine' : 'In this routine, turned off'));
  }

  function toggle(move) {
    const added = inRoutine(move);
    const where = `${person().name}’s ${routine().name}`;
    if (added?.on) return removeWithUndo(store, added.id);
    if (added) {
      const problem = store.update(added.id, { on: true });
      showToast(
        problem || `${move.name} is back on in ${where}.`,
        problem ? null : () => store.update(added.id, { on: false }),
      );
      return;
    }
    const id = exerciseId(target.person, target.routine, move.id);
    const problem = store.add(move, target.person, target.routine);
    showToast(problem || `${move.name} added to the end of ${where}.`, problem ? null : () => store.remove(id));
  }

  // ---- results

  function showResults() {
    found = search(query, filters);
    shown = 0;
    rows.clear();
    list.replaceChildren();
    showMore();
    const filtered = filters.type || filters.part || filters.noFloor || filters.basicGear;
    byId('library-count').textContent = !found.length
      ? `Nothing matches. Try a body part like back, hips or arms${filtered ? ', or turn off a filter.' : '.'}`
      : found.length === moves.length
        ? `${moves.length} to pick from. Tap one to see how to do it.`
        : `${found.length} ${found.length === 1 ? 'match' : 'matches'}`;
  }

  function showMore() {
    const next = found.slice(shown, shown + PAGE_SIZE);
    shown += next.length;
    list.append(...next.map(createRow));
    next.forEach((move) => refreshRow(rows.get(move.id)));
    moreButton.hidden = shown >= found.length;
  }
  moreButton.onclick = showMore;
  // Loads the next page just before the end of the list scrolls into view.
  new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting) && !moreButton.hidden) showMore();
    },
    { root: dialog, rootMargin: '600px' },
  ).observe(moreButton);

  // After a new search, bring the first result back into view without hiding the search box.
  function scrollToResults() {
    const headerHeight = dialog.querySelector('header').offsetHeight;
    if (dialog.scrollTop > headerHeight) dialog.scrollTop = headerHeight;
  }
  function searchAgain() {
    showResults();
    scrollToResults();
  }

  // ---- controls

  byId('library-search').oninput = (event) => {
    query = event.target.value;
    clearTimeout(typingTimer);
    typingTimer = setTimeout(searchAgain, 120);
  };
  byId('library-search').onkeydown = (event) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    event.target.blur(); // hides the phone keyboard
  };
  for (const name of ['type', 'part'])
    byId('library-' + name).onchange = (event) => {
      filters[name] = event.target.value;
      searchAgain();
    };
  for (const [id, name] of [
    ['library-no-floor', 'noFloor'],
    ['library-basic-gear', 'basicGear'],
  ]) {
    byId(id).setAttribute('aria-pressed', String(!!filters[name]));
    byId(id).onclick = (event) => {
      filters[name] = !filters[name];
      event.currentTarget.setAttribute('aria-pressed', String(filters[name]));
      searchAgain();
      onFiltersChanged();
    };
  }
  byId('library-person').onchange = (event) => {
    target.person = event.target.value;
    target.routine = '';
    refresh();
  };
  byId('library-routine').onchange = (event) => {
    target.routine = event.target.value;
    refresh();
  };
  byId('library-done').onclick = () => dialog.close();
  dialog.addEventListener('close', () => {
    rows.clear();
    list.replaceChildren();
    hideToast();
  });

  function refresh() {
    if (!dialog.open) return;
    fillTarget();
    rows.forEach(refreshRow);
  }

  function open(personId, routineId) {
    target.person = personId;
    target.routine = routineId;
    query = '';
    filters.type = '';
    filters.part = '';
    byId('library-search').value = '';
    byId('library-type').value = '';
    byId('library-part').value = '';
    dialog.showModal();
    fillTarget();
    showResults();
    dialog.scrollTop = 0;
  }

  return { open, refresh };
}

function option(label, value) {
  const node = el('option', '', label);
  node.value = value;
  return node;
}

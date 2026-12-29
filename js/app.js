// Puts the page together: the timer screen at the top, and the routine list under it.

import { byId, capitalize, el, minutesAndSeconds } from './util.js';
import { buildSteps, describeDose } from './plan.js';
import { Player } from './player.js';
import { announceStep, setSound, soundIsOn, sounds, speak, stopTalking, unlockSound } from './sound.js';
import { drawInto, loadDrawings, smallDrawing } from './drawings.js';
import { Store } from './store.js';
import { setUpEditDialog } from './edit-dialog.js';
import { setUpLibrary } from './library-dialog.js';
import { setUpPrograms } from './programs-dialog.js';
import { showToast } from './toast.js';
import { setUpWeek } from './week.js';

const PLACE_KEY = 'liquid-motion-place-v1'; // where you were, and your settings

const load = async (path) => {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.json();
};

let storage;
try {
  storage = window.localStorage;
} catch {
  // Some browsers block saved data. The timer still works, but changes don't stick.
}

// ---- what is on screen

let store, library, programs, week, openEditDialog;
let personId = '';
let routineId = '';
let waitForMe = {}; // person id -> true. Each person has their own setting.
const filters = { type: '', part: '', noFloor: false, basicGear: false };

const player = new Player({
  onStep() {
    announceStep(player.step);
    showTimer();
    savePlace();
  },
  onSecond(secondsLeft) {
    if (secondsLeft <= 3) sounds.countdown();
    // Short holds tick every second, so they are never silent in the middle.
    else if (player.step.kind === 'work' && player.step.secs <= 10) sounds.tick();
    showClock();
    savePlace();
  },
  onPose() {
    speak('Get into position', 0);
    changed();
  },
  onDone() {
    stopTalking();
    sounds.finish();
    speak('All done', 1300);
    week.finished(exercises());
    changed();
  },
  onChange: changed,
});

function changed() {
  showTimer();
  savePlace();
  keepScreenOn();
}

const person = () => store.people.find((p) => p.id === personId);
const routine = () => person()?.routines.find((r) => r.id === routineId);
const exercises = () => store.routine(personId, routineId);

function openRoutine(newPersonId, newRoutineId) {
  personId = newPersonId;
  routineId = newRoutineId || person()?.routines[0]?.id || '';
  stopTalking();
  player.waitForMe = !!waitForMe[personId];
  player.open(buildSteps(exercises()));
  showRoutine();
  changed();
}

// ---- the timer screen

function phaseText(step) {
  const { exercise, kind, side } = step;
  const set = `${exercise.unit === 'rep' && !exercise.reps ? 'rep' : 'set'} ${step.set} of ${exercise.sets}`;
  const leftFirst = exercise.sides ? ', left side first' : '';
  if (player.done) return 'Nice work. ' + week.todayText(exercises());
  if (player.isPosing()) return 'Get into position' + (side ? ', ' + side.toLowerCase() : leftFirst);
  if (kind === 'work') return side ? `${side}, ${set}` : capitalize(set);
  if (kind === 'prep') return 'Get ready' + leftFirst;
  if (kind === 'switch') return (exercise.labels.length ? 'Next: ' : 'Switch to your ') + side.toLowerCase();
  return `Rest, then ${side ? side.toLowerCase() + ', ' : ''}${set}`;
}

function buttonText(step) {
  if (player.done) return 'Restart';
  if (player.isHolding()) {
    if (step.kind === 'prep') return 'Start exercise';
    if (step.kind === 'switch') return step.exercise.labels.length ? 'Next' : 'Next side';
    return step.exercise.unit === 'rep' && !step.exercise.reps ? 'Next rep' : 'Next set';
  }
  if (player.running) return 'Pause';
  return player.index || player.left < step.secs ? 'Resume' : 'Start';
}

function showTimer() {
  const step = player.step;
  byId('go').disabled = !step;
  byId('stage').classList.toggle('resting', !!step && step.kind !== 'work' && !player.done);
  if (!step) {
    drawInto(byId('picture'), '');
    byId('name').textContent = 'No exercises in this routine';
    byId('phase').textContent = 'Add some from the library below.';
    byId('time').textContent = '0:00';
    byId('go').textContent = 'Start';
    byId('total').textContent = '';
    byId('feel').textContent = '';
    byId('dose').textContent = '';
    byId('cues').replaceChildren();
    return;
  }
  const { exercise } = step;
  drawInto(byId('picture'), exercise.pic);
  byId('picture').setAttribute('aria-label', 'Drawing of ' + exercise.name);
  byId('name').textContent = player.done ? 'All done' : exercise.name;
  byId('feel').textContent = player.done ? '' : capitalize(exercise.feel);
  byId('dose').textContent = describeDose(exercise);
  byId('phase').textContent = phaseText(step);
  byId('cues').replaceChildren(...exercise.cues.map((cue) => el('li', '', cue)));
  for (const item of byId('routine').children)
    item.classList.toggle('now', item.dataset.id === exercise.id && !player.done);
  showClock();
}

function showClock() {
  const step = player.step;
  if (!step) return;
  const holding = player.isHolding();
  const minutes = (seconds) => Math.round(seconds / 60);
  byId('time').textContent = holding
    ? step.kind === 'rest'
      ? 'Rest'
      : 'Ready?'
    : minutesAndSeconds(player.done ? 0 : player.left);
  byId('progress').style.width = player.done
    ? '100%'
    : holding
      ? '0'
      : 100 * (1 - player.left / player.stepSeconds) + '%';
  byId('go').textContent = buttonText(step);
  byId('total').textContent = player.done
    ? 'Routine finished'
    : `About ${Math.max(1, minutes(player.secondsLeft))} min left of ${Math.max(1, minutes(player.secondsTotal))}`;
}

// ---- the routine under the timer

function showRoutine() {
  week.show();
  byId('person').replaceChildren(
    ...store.people.map((p) => {
      const option = el('option', '', p.name);
      option.value = p.id;
      return option;
    }),
  );
  byId('person').value = personId;
  byId('wait').checked = !!waitForMe[personId];

  byId('tabs').replaceChildren(
    ...(person()?.routines || []).map((r) => {
      const tab = el('button', '', r.name);
      tab.setAttribute('aria-pressed', String(r.id === routineId));
      tab.onclick = () => openRoutine(personId, r.id);
      return tab;
    }),
  );
  byId('routine').replaceChildren(...exercises().map(routineRow));
  byId('note').textContent = [routine()?.when, person()?.note]
    .filter(Boolean)
    .map((text) => text.replace(/\.$/, '') + '.')
    .join(' ');
  byId('remove-routine').hidden = !routine()?.program;
}

function routineRow(exercise) {
  const info = el('span');
  info.append(
    el('b', '', exercise.name),
    el('span', 'feel', capitalize(exercise.feel)),
    el('small', '', describeDose(exercise) + (exercise.on ? '' : ' (off)')),
  );
  const jump = el('button', 'pick');
  jump.append(smallDrawing(exercise.pic), info);
  jump.disabled = !exercise.on;
  jump.onclick = () => {
    player.jumpTo(player.steps.findIndex((step) => step.exercise.id === exercise.id));
    scrollTo({ top: 0 });
  };

  const edit = el('button', 'pill', 'Edit');
  edit.setAttribute('aria-label', 'Edit ' + exercise.name);
  edit.onclick = () => {
    player.pause();
    changed();
    openEditDialog(exercise);
  };

  const item = el('li', exercise.on ? '' : 'off');
  item.dataset.id = exercise.id;
  item.append(jump, edit);
  return item;
}

// Something was added, edited or removed, here or in another tab.
function routinesChanged() {
  if (!routine()) return openRoutine(person()?.id || store.people[0]?.id || '');
  player.update(buildSteps(exercises()));
  showRoutine();
  changed();
  library.refresh();
}

// ---- remembering your place

function savePlace() {
  const place = {
    personId,
    routineId,
    waitForMe,
    sound: soundIsOn(),
    noFloor: filters.noFloor,
    basicGear: filters.basicGear,
    ...player.snapshot(),
  };
  try {
    storage.setItem(PLACE_KEY, JSON.stringify(place));
  } catch {}
}

function loadPlace() {
  try {
    return JSON.parse(storage.getItem(PLACE_KEY)) || {};
  } catch {
    return {};
  }
}

let wakeLock;
async function keepScreenOn() {
  try {
    if (player.running && !wakeLock) {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => (wakeLock = null));
    } else if (!player.running && wakeLock) {
      await wakeLock.release();
    }
  } catch {}
}

// ---- controls

function connectControls() {
  byId('go').onclick = () => {
    unlockSound();
    player.press();
  };
  byId('skip').onclick = () => player.skip();
  byId('back').onclick = () => player.back();
  byId('restart').onclick = () => {
    player.pause();
    player.jumpTo(0);
  };
  byId('person').onchange = (event) => openRoutine(event.target.value);
  byId('wait').onchange = (event) => {
    waitForMe = { ...waitForMe, [personId]: event.target.checked };
    player.setWaitForMe(event.target.checked);
  };
  const showSound = () => {
    byId('sound').textContent = soundIsOn() ? 'Sound on' : 'Sound off';
    byId('sound').setAttribute('aria-pressed', String(soundIsOn()));
  };
  byId('sound').onclick = () => {
    setSound(!soundIsOn());
    showSound();
    savePlace();
  };
  showSound();

  byId('open-library').onclick = () => {
    player.pause();
    changed();
    stopTalking();
    library.open(personId, routineId);
  };

  byId('open-programs').onclick = () => {
    player.pause();
    changed();
    stopTalking();
    programs.open(personId);
  };
  byId('remove-routine').onclick = () => {
    const before = store.copy();
    const { name } = routine();
    const problem = store.removeRoutine(personId, routineId);
    showToast(problem || `${name} removed.`, problem ? null : () => store.restore(before));
  };

  const reset = byId('reset-samples');
  const askToReset = (asked) => {
    reset.dataset.asked = asked ? 'yes' : '';
    reset.textContent = asked ? 'Tap again to erase your changes' : 'Go back to the sample routines';
  };
  reset.onclick = () => {
    if (!reset.dataset.asked) return askToReset(true);
    askToReset(false);
    store.resetToSamples();
  };
  reset.onblur = () => askToReset(false);

  document.addEventListener('keydown', (event) => {
    const typing = event.target.closest?.('input, button, select, dialog');
    if (event.code !== 'Space' || typing) return;
    event.preventDefault();
    byId('go').click();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    keepScreenOn();
    week.show(); // it may be a new day
  });
  window.addEventListener('storage', () => {
    store.reload();
    routinesChanged();
  });
}

// ---- start

async function start() {
  const [moves, handDrawn, starter, programGroups] = await Promise.all([
    load('data/moves.json'),
    load('data/drawings.json'),
    load('data/starter.json'),
    load('data/programs.json'),
  ]);
  loadDrawings(moves, handDrawn);
  store = new Store({ starter, moves, storage, onChange: routinesChanged });

  const place = loadPlace();
  setSound(place.sound !== false);
  waitForMe = { ...place.waitForMe };
  filters.noFloor = !!place.noFloor;
  filters.basicGear = !!place.basicGear;

  openEditDialog = setUpEditDialog(store);
  library = setUpLibrary({ store, moves, filters, onFiltersChanged: savePlace });
  week = setUpWeek({ store, moves, getPerson: person, onProblem: showToast });
  programs = setUpPrograms({ store, moves, groups: programGroups, onOpen: openRoutine });
  byId('open-programs').disabled = false;
  byId('open-library').textContent = `Add from ${moves.length} exercises`;
  byId('open-library').disabled = false;

  const known = store.people.find((p) => p.id === place.personId);
  personId = (known || store.people[0])?.id || '';
  routineId = person()?.routines.find((r) => r.id === place.routineId)?.id || person()?.routines[0]?.id || '';
  player.waitForMe = !!waitForMe[personId];
  player.update(buildSteps(exercises()), place.at ? place : undefined);
  connectControls();
  showRoutine();
  showTimer();
  setInterval(() => player.tick(), 100);
}

start().catch((error) => {
  console.error(error);
  byId('name').textContent = 'The exercises didn’t load';
  byId('phase').textContent = 'Check your connection, then reload this page.';
});

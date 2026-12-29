import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildSteps, cleanExercise } from '../js/plan.js';
import { Player, POSE_SECONDS } from '../js/player.js';

const exercise = (id, fields) => cleanExercise({ id, name: id, sets: 2, secs: 5, rest: 5, ...fields });

// A player on a pretend clock, so a whole routine runs in no time.
function setUp(exercises, options = {}) {
  let time = 0;
  const log = [];
  const player = new Player(
    {
      onStep: () => log.push(player.step.kind),
      onSecond: (second) => log.push(second),
      onPose: () => log.push('pose'),
      onDone: () => log.push('done'),
    },
    () => time,
  );
  player.waitForMe = !!options.waitForMe;
  player.open(buildSteps(exercises));
  const pass = (seconds) => {
    for (let i = 0; i < seconds * 10; i++) {
      time += 100;
      player.tick();
    }
  };
  return { player, log, pass, sleep: (seconds) => (time += seconds * 1000) };
}

test('runs a routine from start to finish by itself', () => {
  const { player, log, pass } = setUp([exercise('a')]);
  player.press();
  pass(30);
  assert.deepEqual(
    log.filter((entry) => typeof entry === 'string'),
    ['prep', 'work', 'rest', 'work', 'done'],
  );
  assert.equal(player.done, true);
  assert.equal(player.running, false);
});

test('pausing stops the clock, and paused time is not counted later', () => {
  const { player, pass, sleep } = setUp([exercise('a')]);
  player.press();
  pass(3);
  player.press();
  const left = player.left;
  sleep(60);
  pass(5);
  assert.equal(player.left, left);
  player.press();
  pass(1);
  assert.ok(Math.abs(player.left - (left - 1)) < 0.01);
});

test('"wait for me" holds at each rest until the button is pressed, then counts five seconds', () => {
  const { player, pass } = setUp([exercise('a')], { waitForMe: true });
  player.press();
  assert.equal(player.isHolding(), false, 'the first countdown runs by itself');
  pass(16);
  assert.equal(player.step.kind, 'rest');
  pass(120);
  assert.equal(player.step.kind, 'rest', 'still waiting two minutes later');
  assert.equal(player.isHolding(), true);

  player.press();
  assert.equal(player.isPosing(), true);
  assert.equal(player.left, POSE_SECONDS);
  pass(4);
  assert.equal(player.step.kind, 'rest');
  pass(1.5);
  assert.equal(player.step.kind, 'work');
});

test('editing a routine keeps your place', () => {
  const { player, pass } = setUp([exercise('a'), exercise('b')]);
  player.press();
  pass(12);
  const left = player.left;
  player.update(buildSteps([exercise('a'), exercise('c'), exercise('b')]));
  assert.equal(player.step.exercise.id, 'a');
  assert.equal(player.left, left);
});

test('removing the current exercise goes to the top and stops', () => {
  const { player, pass } = setUp([exercise('a'), exercise('b')]);
  player.press();
  pass(12);
  player.update(buildSteps([exercise('b')]));
  assert.equal(player.index, 0);
  assert.equal(player.running, false);
});

test('a saved place comes back after the page is closed', () => {
  const first = setUp([exercise('a'), exercise('b')]);
  first.player.press();
  first.pass(27);
  const saved = JSON.parse(JSON.stringify(first.player.snapshot()));

  const second = setUp([exercise('a'), exercise('b')]);
  second.player.update(second.player.steps, saved);
  assert.deepEqual(second.player.snapshot(), saved);
});

test('back restarts the step, or goes to the exercise before it', () => {
  const { player, pass } = setUp([exercise('a')]);
  player.press();
  pass(14.5);
  player.back();
  assert.deepEqual([player.step.kind, player.step.set, player.left], ['work', 1, 5]);
  player.skip();
  player.skip();
  assert.equal(player.step.set, 2);
  player.back();
  assert.deepEqual([player.step.kind, player.step.set], ['work', 1]);
});

test('an empty routine does nothing', () => {
  const { player, pass } = setUp([]);
  player.press();
  player.skip();
  player.back();
  pass(1);
  assert.equal(player.running, false);
});

// The timer itself: which step is on, how long is left, and what happens next.
// It never touches the page. It calls the handlers it is given, and the page decides what to show and play.

import { stepKey } from './plan.js';
import { clampNumber } from './util.js';

// In "wait for me" mode, pressing the button gives this long to get into position.
export const POSE_SECONDS = 5;

export class Player {
  steps = [];
  index = 0;
  left = 0;
  running = false;
  done = false;
  waitForMe = false;
  #posing = ''; // key of the step whose "get into position" count is on
  #lastTick = 0;

  // handlers: onStep() a new step began, onSecond(n) a second passed, onDone() the routine ended,
  // onPose() the "get into position" count began, onChange() anything else worth redrawing
  constructor(handlers = {}, now = () => Date.now()) {
    this.handlers = handlers;
    this.now = now;
  }

  get step() {
    return this.steps[this.index];
  }

  // True for every pause except the very first countdown, which always runs by itself.
  #waitsAt(step) {
    return !!step && !this.done && this.waitForMe && step.kind !== 'work' && step !== this.steps[0];
  }
  isPosing(step = this.step) {
    return this.#waitsAt(step) && this.#posing === stepKey(step);
  }
  isHolding(step = this.step) {
    return this.#waitsAt(step) && !this.isPosing(step);
  }

  get stepSeconds() {
    return this.isPosing() ? POSE_SECONDS : this.step?.secs || 0;
  }
  secondsIn(steps) {
    return steps.reduce((total, step) => total + (this.#waitsAt(step) ? POSE_SECONDS : step.secs), 0);
  }
  get secondsTotal() {
    return this.secondsIn(this.steps);
  }
  get secondsLeft() {
    return this.secondsIn(this.steps.slice(this.index + 1)) + (this.isHolding() ? POSE_SECONDS : this.left);
  }

  // Starts a different routine from the top.
  open(steps) {
    this.running = false;
    this.done = false;
    this.#posing = '';
    this.steps = steps;
    this.index = 0;
    this.left = steps[0]?.secs || 0;
  }

  // Swaps in an edited version of the same routine and keeps the place.
  // "saved" is what snapshot() returned before the page was last closed.
  update(steps, saved) {
    const key = saved ? saved.at : this.step && stepKey(this.step);
    const left = saved ? saved.left : this.left;
    this.steps = steps;
    let index = steps.findIndex((step) => stepKey(step) === key);

    if (index >= 0) {
      this.index = index;
      this.left = Math.min(clampNumber(left, 0, 0, 9999) || this.step.secs, this.stepSeconds);
    } else {
      // That exact step is gone. Go to the start of the same exercise, or to the top.
      const exerciseId = String(key || '').split('|')[0];
      index = steps.findIndex((step) => step.exercise.id === exerciseId);
      if (index < 0) this.running = false;
      this.index = Math.max(0, index);
      this.left = this.step?.secs || 0;
    }
    if (saved?.done && steps.length) this.done = true;
  }

  snapshot() {
    return { at: this.step ? stepKey(this.step) : null, left: this.left, done: this.done };
  }

  // The big button.
  press() {
    if (!this.step) return;
    this.#lastTick = this.now();
    if (this.isHolding()) {
      this.running = true;
      this.#posing = stepKey(this.step);
      this.left = POSE_SECONDS;
      this.handlers.onPose?.();
      return;
    }
    if (this.done) {
      this.jumpTo(0);
      this.running = true;
    } else {
      this.running = !this.running;
    }
    if (this.running && this.index === 0 && this.left === this.steps[0].secs) this.handlers.onStep?.();
    this.handlers.onChange?.();
  }

  pause() {
    this.running = false;
  }

  jumpTo(index) {
    if (index < 0 || index >= this.steps.length) return;
    this.done = false;
    this.#posing = '';
    this.index = index;
    this.left = this.step.secs;
    this.#lastTick = this.now();
    this.handlers.onChange?.();
  }

  skip() {
    if (this.steps.length && !this.done) this.#advance();
  }

  // Restarts the current step, or goes to the last exercise step if this one has only just begun.
  back() {
    if (!this.step) return;
    if (this.done || this.isPosing() || this.step.secs - this.left > 3) return this.jumpTo(this.index);
    let index = this.index - 1;
    while (index > 0 && this.steps[index].kind !== 'work') index--;
    this.jumpTo(Math.max(0, index));
  }

  setWaitForMe(on) {
    this.waitForMe = on;
    this.#posing = '';
    if (this.step && this.step.kind !== 'work' && !this.done) {
      this.left = this.step.secs;
      this.#lastTick = this.now();
    }
    this.handlers.onChange?.();
  }

  // Call this often. It measures real time, so a slow or late call doesn't make the timer drift.
  tick() {
    if (!this.running) return;
    const now = this.now();
    const elapsed = (now - this.#lastTick) / 1000;
    this.#lastTick = now;
    if (this.isHolding()) return;

    const before = Math.ceil(this.left);
    this.left -= elapsed;
    if (this.left <= 0) return this.#advance();
    const after = Math.ceil(this.left);
    if (after < before) this.handlers.onSecond?.(after);
  }

  #advance() {
    this.#posing = '';
    this.#lastTick = this.now();
    if (this.index + 1 >= this.steps.length) {
      this.done = true;
      this.running = false;
      this.left = 0;
      this.handlers.onDone?.();
      return;
    }
    this.index++;
    this.left = this.step.secs;
    this.handlers.onStep?.();
  }
}

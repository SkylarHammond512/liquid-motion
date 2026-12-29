// Beeps and spoken cues. Everything here is allowed to fail quietly, because some browsers block sound.

let context;
let speechTimer;
let enabled = true;

export const soundIsOn = () => enabled;

export function setSound(on) {
  enabled = on;
  if (!on) stopTalking();
}

// Phones only allow sound after a tap, so call this from the Start button.
export function unlockSound() {
  try {
    context ??= new (window.AudioContext || window.webkitAudioContext)();
    context.resume();
    if (enabled) {
      const silence = new SpeechSynthesisUtterance(' ');
      silence.volume = 0;
      speechSynthesis.speak(silence);
    }
  } catch {}
}

function beep(frequency, seconds, delay = 0, volume = 0.6) {
  if (!enabled || !context) return;
  try {
    if (context.state !== 'running') context.resume();
    const tone = context.createOscillator();
    const gain = context.createGain();
    const start = context.currentTime + 0.03 + delay;
    tone.type = 'triangle';
    tone.frequency.value = frequency;
    // Fade in and out so the tone doesn't click.
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.01);
    gain.gain.setValueAtTime(volume, start + seconds * 0.7);
    gain.gain.exponentialRampToValueAtTime(0.001, start + seconds);
    tone.connect(gain).connect(context.destination);
    tone.start(start);
    tone.stop(start + seconds + 0.02);
  } catch {}
}

export function stopTalking() {
  clearTimeout(speechTimer);
  try {
    speechSynthesis.cancel();
  } catch {}
}

// Speech waits a moment by default so it doesn't cover the beeps.
export function speak(text, delay = 800) {
  stopTalking();
  if (!enabled) return;
  speechTimer = setTimeout(() => {
    try {
      speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    } catch {}
  }, delay);
}

export const sounds = {
  // Two rising notes: start working.
  work() {
    beep(784, 0.18);
    beep(1175, 0.4, 0.2);
  },
  // Two falling notes: stop working.
  pause() {
    beep(784, 0.18);
    beep(523, 0.5, 0.2);
  },
  finish() {
    beep(784, 0.18);
    beep(988, 0.18, 0.2);
    beep(1319, 0.7, 0.4);
  },
  countdown: () => beep(660, 0.15, 0, 0.5),
  tick: () => beep(440, 0.12, 0, 0.45),
};

// What the voice says when an exercise starts.
const SPOKEN = {
  'pillow-squeeze': 'Squeeze',
  'neck-tilt': 'Tilt',
  'wrist-stretch': 'Stretch',
  'overhead-reach': 'Reach',
  'chest-opener': 'Squeeze',
  'ankle-circles': 'Circle',
  'suitcase-carry': 'Walk',
};
const startWord = (exercise) =>
  exercise.say || (Object.hasOwn(SPOKEN, exercise.pic) ? SPOKEN[exercise.pic] : exercise.reps ? 'Go' : 'Hold');

export function announceStep(step) {
  if (step.kind === 'work') {
    sounds.work();
    speak(startWord(step.exercise), 600);
    return;
  }
  sounds.pause();
  if (step.kind === 'prep') speak('Next, ' + step.exercise.name);
  if (step.kind === 'switch') speak(step.exercise.labels.length ? step.side : 'Switch sides');
  if (step.kind === 'rest') speak('Rest');
}

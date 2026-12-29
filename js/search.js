// Finds moves in the library from everyday words, like "back stretch" or "butt band".

export const BODY_PARTS = {
  neck: { label: 'Neck', words: 'neck' },
  shoulders: { label: 'Shoulders', words: 'shoulder delt' },
  chest: { label: 'Chest', words: 'chest pec' },
  upback: { label: 'Upper back', words: 'back upback spine' },
  lowback: { label: 'Lower back', words: 'back lowback spine lumbar' },
  arms: { label: 'Arms', words: 'arm' },
  wrists: { label: 'Wrists and hands', words: 'wrist hand forearm finger' },
  core: { label: 'Belly and waist', words: 'core ab abs stomach belly tummy waist' },
  hips: { label: 'Hips', words: 'hip' },
  butt: { label: 'Butt', words: 'butt glute buttock bum booty' },
  quads: { label: 'Front of thighs', words: 'quad thigh leg' },
  hams: { label: 'Back of thighs', words: 'hamstring ham thigh leg' },
  inner: { label: 'Inner thighs', words: 'groin adductor thigh leg' },
  calves: { label: 'Calves', words: 'calf calves leg' },
  feet: { label: 'Ankles, shins and feet', words: 'ankle foot feet shin toe' },
};

export const POSITIONS = {
  stand: { label: 'Standing', words: 'standing stand' },
  seat: { label: 'Sitting', words: 'sitting seated sit chair' },
  bed: { label: 'On the bed or floor', words: 'lying laying bed floor' },
  floor: { label: 'On the floor', words: 'floor' },
  bench: { label: 'On a bench', words: 'bench lying' },
};

const TYPE_WORDS = {
  stretch: 'stretch stretching flexibility mobility loosen',
  dumbbell: 'dumbbell weight strength strengthen workout lift',
  band: 'band tube resistance strength strengthen workout',
};

// Phrases that mean one body part or move but would mislead a word-by-word search.
const PHRASES = [
  [/\b(back|backs) of (the |my |your )?(thigh|leg)s?\b/g, 'hamstring'],
  [/\bfront of (the |my |your )?(thigh|leg)s?\b/g, 'quad'],
  [/\binner (thigh|leg)s?\b/g, 'groin'],
  [/\b(back|backs) of (the |my |your )?(upper )?arms?\b/g, 'tricep'],
  [/\bfront of (the |my |your )?(upper )?arms?\b/g, 'bicep'],
  [/\b(back|backs) of (the |my |your )?shoulders?\b/g, 'rear delt'],
  [/\blow(er)? back\b/g, 'lowback'],
  [/\b(upper|mid|middle) back\b/g, 'upback'],
  [/\bsix ?pack\b/g, 'abs'],
  [/\bpush ?ups?\b/g, 'pushup'],
  [/\bpull ?downs?\b/g, 'pulldown'],
  [/\bsit(ting)? down\b/g, 'sitting'],
];
const NO_FLOOR = /\b(no|not on the|not on|without|off the|skip) (the )?floor\b/g;

const IGNORED = new Set(
  'a an the my your our for of and or with to in on at some best good day common move exercise i we need want do that is are leg’s'.split(
    ' ',
  ),
);
// Too vague to count when they only appear in the "where you feel it" line.
const VAGUE = new Set(
  'back front side low upper top the of and leg inside outside whole around between deep in your'.split(' '),
);

const singular = (word) => (word.length > 3 && !/ss$/.test(word) ? word.replace(/s$/, '') : word);
export const toWords = (text) =>
  String(text)
    .toLowerCase()
    .replace(/[’']/g, '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map(singular);

// True when two words differ by one typo: a wrong, missing, extra or swapped letter.
function almostEqual(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let typos = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++typos > 1) return false;
    if (a[i] === b[j + 1] && a[i + 1] === b[j]) {
      i += 2;
      j += 2;
    } else if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else {
      i++;
      j++;
    }
  }
  return typos + (a.length - i) + (b.length - j) < 2;
}

// Each move gets a word -> score table. 0 is the best match: the main body part.
function wordScores(move) {
  const scores = new Map();
  const add = (text, score) =>
    toWords(text).forEach((word) => {
      if (!scores.has(word) || scores.get(word) > score) scores.set(word, score);
    });
  move.parts.forEach((part, i) => add(BODY_PARTS[part].words, i ? 2 : 0));
  add(move.name, 1);
  add(move.words || '', 2);
  add([TYPE_WORDS[move.type], POSITIONS[move.pos].words, ...move.gear].join(' '), 2);
  toWords(move.feel).forEach((word) => {
    if (!VAGUE.has(word) && !scores.has(word)) scores.set(word, 2);
  });
  if (/push-up/i.test(move.name + move.words)) add('pushup', 1);
  if (/pull ?down/i.test(move.name + move.words)) add('pulldown', 1);
  return scores;
}

export function createSearch(moves) {
  const entries = moves.map((move, position) => ({ move, position, scores: wordScores(move) }));
  const vocabulary = new Set(entries.flatMap((entry) => [...entry.scores.keys()]));

  // A whole known word matches only itself, so "butt" does not bring up "butterfly".
  // Otherwise match the start of a word, and if nothing starts that way, allow one typo.
  function matcher(word) {
    if (vocabulary.has(word)) return (candidate) => candidate === word;
    if ([...vocabulary].some((known) => known.startsWith(word))) return (candidate) => candidate.startsWith(word);
    return word.length > 3 ? (candidate) => almostEqual(word, candidate) : () => false;
  }

  // filters: { type, part, noFloor, basicGear }
  return function search(query, filters = {}) {
    let text = query.toLowerCase().replace(/[’']/g, '').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
    let noFloor = !!filters.noFloor;
    text = text.replace(NO_FLOOR, () => {
      noFloor = true;
      return '';
    });
    for (const [phrase, word] of PHRASES) text = text.replace(phrase, word);
    const matchers = toWords(text)
      .filter((word) => !IGNORED.has(word))
      .map(matcher);

    const hits = [];
    for (const { move, position, scores } of entries) {
      if (filters.type === 'strength' ? move.type === 'stretch' : filters.type && move.type !== filters.type) continue;
      if (filters.part && !move.parts.includes(filters.part)) continue;
      if (noFloor && move.pos === 'floor') continue;
      if (filters.basicGear && (move.pos === 'bench' || move.gear.includes('Loop band'))) continue;

      // Every word has to match something. The lower the total, the better.
      let total = filters.part && move.parts[0] !== filters.part ? 2 : 0;
      for (const matches of matchers) {
        let best = Infinity;
        for (const [word, score] of scores) if (score < best && matches(word)) best = score;
        total += best;
      }
      if (total < Infinity) hits.push({ move, position, total });
    }
    return hits.sort((a, b) => a.total - b.total || a.position - b.position).map((hit) => hit.move);
  };
}

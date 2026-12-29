// Makes data/moves.json from the move lists and the poses. Run it with: npm run build
//
//   moves-stretch.js, moves-strength.js   the text of each move: name, tips, sets, times
//   poses-stretch.js, poses-strength.js   the body position for each drawing
//   figure.js                             turns a body position into a drawing string

import { readFileSync, writeFileSync } from 'node:fs';
import stretches from './moves-stretch.js';
import strength from './moves-strength.js';
import stretchPoses from './poses-stretch.js';
import strengthPoses from './poses-strength.js';

const file = (path) => new URL('../data/' + path, import.meta.url);
const handDrawn = JSON.parse(readFileSync(file('drawings.json'), 'utf8'));
const poses = { ...stretchPoses, ...strengthPoses };

const TYPES = { s: 'stretch', d: 'dumbbell', b: 'band' };
const OPTIONAL = ['reps', 'sides', 'bySide', 'switch', 'unit', 'per', 'labels', 'say'];

// The move lists use one-letter names to keep 200 entries short. This spells them out.
function expand(short) {
  const move = {
    id: short.id,
    name: short.n,
    feel: short.f,
    parts: short.g,
    type: TYPES[short.t],
    pos: short.p,
    gear: short.e,
    sets: short.sets,
    secs: short.secs,
    rest: short.rest,
  };
  for (const field of OPTIONAL) if (short[field]) move[field] = short[field];
  if (short.w) move.weight = short.w;

  move.cues = [...short.c];
  if (short.e.includes('Door anchor') && !/shut door/.test(move.cues.join())) {
    move.cues.push('Shut the door and tug the band before you start.');
  }
  if (short.a) move.words = short.a; // extra words the search should know

  const picture = short.pic || short.id;
  if (handDrawn[picture]) move.pic = picture;
  else if (poses[short.id]) move.art = poses[short.id];
  else throw new Error(`${short.id} has no drawing`);
  return move;
}

const moves = [...stretches, ...strength].map(expand);
writeFileSync(file('moves.json'), '[\n' + moves.map((move) => JSON.stringify(move)).join(',\n') + '\n]\n');
console.log(`Wrote ${moves.length} moves`);

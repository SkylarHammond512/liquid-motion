// Makes docs/moves.svg, the sheet of sample drawings in the README, from the same data the app uses.
// Run it with: node tools/readme-picture.js

import { readFileSync, writeFileSync } from 'node:fs';
import { shapesToSvg } from '../js/drawings.js';

const SHOWN = [
  ['goblet-squat', 'childs-pose', 'band-row', 'lateral-raise'],
  ['down-dog', 'reverse-lunge', 'side-bend', 'band-fire-hydrant'],
  ['floor-press', 'standing-quad', 'single-leg-rdl', 'band-lat-pulldown'],
];
const COLORS = {
  fig: '#4a4453',
  far: '#8c8496',
  arm: '#231f2a',
  hot: '#e0301e',
  prop: '#fff',
  propline: '#1b1820',
  gear: '#1c4fd6',
};
const WIDTH = 176;
const HEIGHT = 186;

const file = (path) => new URL('../' + path, import.meta.url);
const moves = new Map(JSON.parse(readFileSync(file('data/moves.json'), 'utf8')).map((move) => [move.id, move]));

const tiles = SHOWN.flatMap((row, y) =>
  row.map((id, x) => {
    const { name, art } = moves.get(id);
    return `<g transform="translate(${x * WIDTH + 8} ${y * HEIGHT + 8})">
<rect width="160" height="170" rx="10" fill="#ffd02e"/>
<path d="M4 141H156" stroke="#1b1820" stroke-width="1.5"/>${shapesToSvg(art)}
<text x="80" y="161" text-anchor="middle" font-size="13" font-weight="700" fill="#1b1820">${name}</text>
</g>`;
  }),
);
const width = SHOWN[0].length * WIDTH;
const height = SHOWN.length * HEIGHT;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="system-ui, 'Segoe UI', Arial, sans-serif">
${tiles.join('\n')}
</svg>
`;
writeFileSync(
  file('docs/moves.svg'),
  svg.replace(/var\(--(\w+)\)/g, (_, name) => COLORS[name]),
);

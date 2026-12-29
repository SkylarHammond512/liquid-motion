// Draws the exercise figures.
//
// Most drawings are stored as short strings, not picture files, so all 200 load at once and follow the page's colors.
// A drawing is a list of shapes separated by ";". Each shape is a letter, sometimes a width, then points:
//
//   f12 80,90 95,110 90,135   a line 12 wide in the body color, through three points
//   r a h g l                 the same, in other colors: far limb, arm, highlighted muscle, band or towel, outline
//   t19 a b c                 a curved line, for a rounded back
//   o10 80,30                 a head
//   r 4,118 152,22            a box (r with no width): a bed, bench, wall or step. Position, then size
//   d 60,90 45                a dumbbell seen from the side, turned 45 degrees
//   e 60,90                   a dumbbell seen end-on
//   m a b / q a b c           an arrow, straight or curved
//   v 8,132 / v1 6,14         the note "Seen from above" or "Seen from behind"
//
// tools/ holds the code that makes these strings from body positions.

const LINE_COLOR = { f: 'fig', r: 'far', a: 'arm', h: 'hot', g: 'gear', l: 'propline', t: 'fig' };
const GROUND = '<path d="M4 141H156" stroke="var(--propline)" stroke-width="1.5"/>';

const path = (d, color, width) =>
  `<path d="${d}" fill="none" stroke="var(--${color})" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

function arrow(points, curved) {
  const tip = points.at(-1);
  const from = points.at(-2);
  const angle = Math.atan2(tip[1] - from[1], tip[0] - from[0]);
  const barb = (turn) => [tip[0] - 7 * Math.cos(angle + turn), tip[1] - 7 * Math.sin(angle + turn)].map(Math.round);
  const shaft = curved ? `M${points[0]}Q${points[1]} ${tip}` : 'M' + points.join('L');
  return path(`${shaft}M${barb(0.55)}L${tip}L${barb(-0.55)}`, 'hot', 2.5);
}

function shape(token) {
  const [head, ...rest] = token.split(' ');
  const letter = head[0];
  const width = Number(head.slice(1)) || 0;
  const points = rest.map((point) => point.split(',').map(Number));
  const [x, y] = points[0];

  if (letter === 'r' && !width) {
    const [w, h] = points[1];
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="var(--prop)" stroke="var(--propline)" stroke-width=".5"/>`;
  }
  switch (letter) {
    case 'o':
      return `<circle cx="${x}" cy="${y}" r="${width}" fill="var(--fig)"/>`;
    case 'd':
      return `<g transform="translate(${x},${y}) rotate(${points[1]})" stroke="var(--gear)"><path d="M-9 0H9" stroke-width="4"/><path d="M-10-6V6M10-6V6" stroke-width="6"/></g>`;
    case 'e':
      return `<circle cx="${x}" cy="${y}" r="6.5" fill="var(--gear)"/><circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`;
    case 'v':
      return `<text x="${x}" y="${y}" font-size="9" font-weight="700" fill="var(--propline)">Seen from ${width ? 'behind' : 'above'}</text>`;
    case 'm':
      return arrow(points, false);
    case 'q':
      return arrow(points, true);
    case 't':
      return path(`M${points[0]}Q${points[1]} ${points[2]}`, 'fig', width);
    default:
      return path('M' + points.join('L'), LINE_COLOR[letter] || 'fig', width);
  }
}

export const shapesToSvg = (drawing) => drawing.split(';').map(shape).join('');

let artById = {};
let svgById = {};

// "moves" carry their own drawing strings. "handDrawn" is data/drawings.json, the 24 made before the string format.
export function loadDrawings(moves, handDrawn) {
  artById = Object.fromEntries(moves.filter((move) => move.art).map((move) => [move.id, move.art]));
  svgById = handDrawn;
}

const has = (object, key) => Object.hasOwn(object, key);

export function drawInto(svg, id) {
  if (!id) svg.innerHTML = GROUND;
  else if (has(svgById, id)) svg.innerHTML = GROUND + svgById[id];
  else if (has(artById, id)) svg.innerHTML = GROUND + shapesToSvg(artById[id]);
  else
    svg.innerHTML =
      '<g fill="var(--propline)" text-anchor="middle" font-weight="700"><text x="80" y="68" font-size="17">No drawing yet</text><text x="80" y="88" font-size="12">Follow the tips</text></g>';
}

export function smallDrawing(id) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 160 146');
  svg.setAttribute('aria-hidden', 'true');
  drawInto(svg, id);
  return svg;
}

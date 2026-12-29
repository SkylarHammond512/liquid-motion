// Turns a body position into a drawing string. js/drawings.js explains the string format.
//
// Angles are in degrees: 0 points right, 90 points up. Positions are on a 160 by 146 picture, with y going down.
// side() draws a person from the side, facing right. front() draws them from the front.
// Both take a hip position, a torso angle, and arms and legs given either as a hand or foot position ("to")
// or as two angles ("a"). When it is a position, ik() works out where the elbow or knee has to be.

const R = Math.PI / 180;
const pt = (p, a, l) => [p[0] + l * Math.cos(a * R), p[1] - l * Math.sin(a * R)]; // walk from p at angle a for length l
const ang = (a, b) => Math.atan2(a[1] - b[1], b[0] - a[0]) / R; // angle from a to b
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; // a point part of the way from a to b

// Lengths: thigh, shin, torso, head, upper arm, forearm
const TH = 27;
const SH = 27;
const TO = 31;
const HE = 24;
const UA = 23;
const FA = 23;

// Finds the elbow or knee for a limb from a to b. s is 1 or -1 and picks which way it bends.
const ik = (a, b, l1, l2, s, id) => {
  let d = dist(a, b);
  if (d > l1 + l2 + 0.01) {
    if (d > l1 + l2 + 2) console.log('  far', id, (d - l1 - l2).toFixed(1));
    const e = ang(a, b);
    return [pt(a, e, l1), pt(a, e, l1 + l2)];
  }
  d = Math.max(d, Math.abs(l1 - l2) + 0.5);
  const c = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))) / R;
  return [pt(a, ang(a, b) + s * c, l1), b];
};
const n1 = (v) => {
  const r = Math.round(v * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(0);
};
const P = (c, w, ...ps) => c + w + ' ' + ps.map((p) => n1(p[0]) + ',' + n1(p[1])).join(' ');
// Side view, facing right (dir=1). limb spec: {to:[x,y],b:±1} or [ang1,ang2]
// opt: hip, tor (deg), head(deg), near leg L, far leg F (each {to|a, b, foot}), arm A (near), B (far)
function side(o, id) {
  const hip = o.hip,
    tor = o.tor ?? 90,
    mid = o.mid,
    sh = o.sh || pt(hip, tor, TO),
    hd = pt(sh, o.head ?? tor, HE),
    out = [],
    J = { hip, sh, hd };
  const leg = (l, key) => {
    if (!l) return;
    const s = l.b ?? 1,
      [k, a] = l.to
        ? ik(hip, l.to, TH, SH, s, id + ' ' + key)
        : [pt(hip, l.a[0], TH), pt(pt(hip, l.a[0], TH), l.a[1], SH)];
    const f = l.foot === null ? null : pt(a, l.foot ?? 0, 10);
    J[key] = { k, a, f };
    return { k, a, f };
  };
  const arm = (l, key) => {
    if (!l) return;
    const s = l.b ?? -1,
      [e, h] = l.to
        ? ik(sh, l.to, UA, FA, s, id + ' ' + key)
        : [pt(sh, l.a[0], UA), pt(pt(sh, l.a[0], UA), l.a[1], FA)];
    J[key] = { e, h };
    return { e, h };
  };
  const L = leg(o.L, 'L'),
    F = leg(o.F, 'F'),
    A = arm(o.A, 'A'),
    B = arm(o.B, 'B');
  const drawLeg = (g, c, w) => {
    out.push(P(c, w, hip, g.k, g.a));
    if (g.f) out.push(P(c, 6, [g.a[0], g.a[1] + 1], [g.f[0], g.f[1] + 1]));
  };
  const shi = mix(sh, hip, 0.1);
  if (B && !o.Bfront) out.push(P('r', 7, sh, B.e, B.h));
  if (F) drawLeg(F, 'r', 10);
  if (o.under) out.push(...o.under(J));
  if (L) drawLeg(L, 'f', 12);
  if (o.bend) {
    const c = o.bend;
    out.push('t19 ' + [mix(hip, sh, 0.1), c, shi].map((p) => n1(p[0]) + ',' + n1(p[1])).join(' '));
  } else out.push(P('f', 19, mix(hip, sh, 0.12), shi));
  out.push('o10 ' + n1(hd[0]) + ',' + n1(hd[1]));
  if (o.over) out.push(...o.over(J));
  if (A) out.push(P('a', 7, sh, A.e, A.h));
  return finish(out, J, o, id);
}
function front(o, id) {
  const c = o.hip,
    tor = o.tor ?? 90,
    top = pt(c, tor, o.len || TO),
    ax = [Math.cos((tor - 90) * R), -Math.sin((tor - 90) * R)],
    hw = 7,
    sw = o.sw ?? 11;
  const sl = [top[0] - ax[0] * sw, top[1] - ax[1] * sw],
    sr = [top[0] + ax[0] * sw, top[1] + ax[1] * sw],
    hl = [c[0] - hw, c[1]],
    hr = [c[0] + hw, c[1]],
    hd = pt(top, o.head ?? tor, o.hl || HE + 1),
    out = [],
    J = { hip: c, sh: top, hd, sl, sr, hl, hr };
  const leg = (l, h, key, def) => {
    const s = l.b ?? def,
      [k, a] = l.to
        ? ik(h, l.to, l.len || 26.7, l.len || 26.7, s, id + ' ' + key)
        : [pt(h, l.a[0], TH), pt(pt(h, l.a[0], TH), l.a[1], SH)];
    J[key] = { k, a };
    if (!l.hide) out.push(P(l.c || 'f', l.c === 'r' ? 10 : 12, h, k, a));
    if (l.foot != null) {
      const f = pt(a, l.foot, 10);
      out.push(P(l.c || 'f', 6, [a[0], a[1] + 1], [f[0], f[1] + 1]));
    }
  };
  const arm = (l, s0, key, def) => {
    if (!l) return null;
    const s = l.b ?? def,
      [e, h] = l.to
        ? ik(s0, l.to, UA, FA, s, id + ' ' + key)
        : [pt(s0, l.a[0], UA), pt(pt(s0, l.a[0], UA), l.a[1], FA)];
    J[key] = { e, h };
    return [P('a', 7, s0, e, h), l.back];
  };
  leg(o.L, hl, 'L', -1);
  leg(o.R, hr, 'R', 1);
  const a = arm(o.AL, sl, 'AL', -1),
    b = arm(o.AR, sr, 'AR', 1);
  for (const q of [a, b]) if (q && q[1]) out.push(q[0]);
  if (o.under) out.push(...o.under(J));
  out.push(P('f', 19, mix(top, c, 0.03), mix(top, c, 0.9)));
  if (o.neck !== false && o.head != null) out.push(P('f', 9, top, pt(top, o.head, 14)));
  out.push('o10 ' + n1(hd[0]) + ',' + n1(hd[1]));
  for (const q of [a, b]) if (q && !q[1]) out.push(q[0]);
  J.front = true;
  return finish(out, J, o, id);
}
// hot spots. side view: + = front of body
const off = (a, b, t0, t1, d) => {
  const g = ang(a, b) + 90,
    p = pt(mix(a, b, t0), g, d),
    q = pt(mix(a, b, t1), g, d);
  return [p, q];
};
function hot(J, name) {
  const m = name.match(/^(\w+?)(\d?)$/),
    k = J.L,
    k2 = J.F;
  const H = {
    quad: () => off(J.hip, k.k, 0.3, 0.85, 4),
    quadF: () => off(J.hip, k2.k, 0.3, 0.85, 4),
    ham: () => off(J.hip, k.k, 0.3, 0.85, -4),
    hamF: () => off(J.hip, k2.k, 0.3, 0.85, -3),
    butt: () => off(J.hip, J.sh, -0.12, 0.18, 7),
    hipf: () => [
      pt(mix(J.hip, J.sh, 0.18), ang(J.hip, J.sh) - 90, 6),
      pt(mix(J.hip, k.k, 0.32), ang(J.hip, k.k) + 90, 4),
    ],
    hipfF: () => [
      pt(mix(J.hip, J.sh, 0.18), ang(J.hip, J.sh) - 90, 6),
      pt(mix(J.hip, k2.k, 0.32), ang(J.hip, k2.k) + 90, 3),
    ],
    calf: () => off(k.k, k.a, 0.15, 0.75, -4),
    calfF: () => off(k2.k, k2.a, 0.15, 0.75, -3),
    shin: () => off(k.k, k.a, 0.3, 0.9, 4),
    shinF: () => off(k2.k, k2.a, 0.3, 0.9, 3),
    chest: () => off(J.hip, J.sh, 0.62, 0.95, -7),
    abs: () => off(J.hip, J.sh, 0.2, 0.6, -7),
    lowback: () => off(J.hip, J.sh, 0.08, 0.45, 7),
    upback: () => off(J.hip, J.sh, 0.6, 1, 7),
    lat: () => off(J.hip, J.sh, 0.4, 0.8, 5),
    neckb: () => off(J.sh, J.hd, 0.12, 0.55, 4),
    neckf: () => off(J.sh, J.hd, 0.12, 0.55, -4),
    sho: () => off(J.sh, J.A.e, -0.05, 0.35, 3),
    shob: () => off(J.sh, J.A.e, -0.05, 0.4, -3),
    bi: () => off(J.sh, J.A.e, 0.3, 0.9, 2.5),
    tri: () => off(J.sh, J.A.e, 0.3, 0.9, -2.5),
    fore: () => off(J.A.e, J.A.h, 0.15, 0.8, 2.5),
    foreb: () => off(J.A.e, J.A.h, 0.15, 0.8, -2.5),
    toe: () => [J.L.a, J.L.f],
    sole: () => off(J.L.a, J.L.f, 0.1, 1, -4),
    ank: () => [mix(k.k, k.a, 0.8), k.a],
  };
  const f = {
    chest: () => [
      mix(J.sl, J.sr, 0.15).map((v, i) => v + (i ? 7 : 0)),
      mix(J.sl, J.sr, 0.85).map((v, i) => v + (i ? 7 : 0)),
    ],
    upback: () => [
      mix(J.sl, J.sr, 0.15).map((v, i) => v + (i ? 9 : 0)),
      mix(J.sl, J.sr, 0.85).map((v, i) => v + (i ? 9 : 0)),
    ],
    abs: () => [mix(J.hip, J.sh, 0.25), mix(J.hip, J.sh, 0.65)],
    waistL: () => off(J.hip, J.sh, 0.15, 0.7, 8),
    waistR: () => off(J.hip, J.sh, 0.15, 0.7, -8),
    delL: () => off(J.sl, J.AL.e, -0.05, 0.4, J.AL.e[0] < J.sl[0] ? 1 : 1),
    delR: () => off(J.sr, J.AR.e, -0.05, 0.4, -1),
    innerL: () => off(J.hl, J.L.k, 0.25, 0.8, 4),
    innerR: () => off(J.hr, J.R.k, 0.25, 0.8, -4),
    outL: () => off(J.hl, J.L.k, 0, 0.5, -4),
    outR: () => off(J.hr, J.R.k, 0, 0.5, 4),
    quadL: () => off(J.hl, J.L.k, 0.3, 0.85, 0),
    quadR: () => off(J.hr, J.R.k, 0.3, 0.85, 0),
    neckL: () => off(J.sh, J.hd, 0.1, 0.5, 5),
    neckR: () => off(J.sh, J.hd, 0.1, 0.5, -5),
    trapL: () => [mix(J.sh, J.sl, 0.35).map((v, i) => v - (i ? 6 : 0)), J.sl.map((v, i) => v - (i ? 3 : 0))],
    trapR: () => [mix(J.sh, J.sr, 0.35).map((v, i) => v - (i ? 6 : 0)), J.sr.map((v, i) => v - (i ? 3 : 0))],
    latL: () => off(J.hip, J.sh, 0.4, 0.95, 8),
    latR: () => off(J.hip, J.sh, 0.4, 0.95, -8),
    triL: () => off(J.sl, J.AL.e, 0.3, 0.9, 0),
    triR: () => off(J.sr, J.AR.e, 0.3, 0.9, 0),
    buttc: () => [
      [J.hip[0] - 6, J.hip[1] - 1],
      [J.hip[0] + 6, J.hip[1] - 1],
    ],
    lowback: () => [mix(J.hip, J.sh, 0.15), mix(J.hip, J.sh, 0.42)],
  };
  const fn = (J.front ? f : H)[name];
  if (!fn) throw Error('hot ' + name);
  return P('h', 6, ...fn());
}
function finish(out, J, o, id) {
  const pre = o.pre ? (typeof o.pre === 'function' ? o.pre(J) : o.pre) : [];
  const post = o.post ? o.post(J) : [];
  const hs = (o.hot || '')
    .split(' ')
    .filter(Boolean)
    .map((h) => hot(J, h));
  return [
    ...pre,
    ...out,
    ...post,
    ...hs,
    ...(o.hotp || []),
    ...(o.arrow ? [typeof o.arrow === 'function' ? o.arrow(J) : o.arrow] : []),
  ].join(';');
}
// props
const box = (x, y, w, h) => `r ${x},${y} ${w},${h}`,
  wall = (x) => box(x, 6, 8, 134),
  bed = (x = 4, w = 152) => box(x, 118, w, 22),
  mat = (x = 8, w = 144) => box(x, 135, w, 5);
const line = (c, w, ...p) => P(c, w, ...p),
  band = (...p) => P('g', 2.5, ...p),
  towel = (...p) => P('g', 4, ...p),
  db = (p, r = 0) => `d ${n1(p[0])},${n1(p[1])} ${r}`,
  de = (p) => `e ${n1(p[0])},${n1(p[1])}`,
  ar = (a, b) => `m ${n1(a[0])},${n1(a[1])} ${n1(b[0])},${n1(b[1])}`,
  cu = (a, c, b) => `q ${[a, c, b].map((p) => n1(p[0]) + ',' + n1(p[1])).join(' ')}`;
export { side, front, pt, mix, box, wall, bed, mat, line, band, towel, db, de, ar, cu };

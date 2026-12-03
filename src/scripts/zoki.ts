// Zoki: telo i glava iz simbola (ZokiDefs.astro), ruke se računaju iz ramena do šake.
// Nadlaktica i podlaktica imaju stalnu dužinu, pa ruka ne može da se izduži.

const NS = 'http://www.w3.org/2000/svg';
type P = [number, number];

const UPPER = 62;
const FORE = 62;
const SHOULDER_A: P = [66, 112]; // rame levo u slici
const SHOULDER_B: P = [134, 112]; // rame desno u slici
export const REST_A: P = [48, 232];
export const REST_B: P = [152, 232];

const el = (parent: Element, tag: string, attrs: Record<string, string | number>) => {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, String(attrs[k]));
  parent.appendChild(e);
  return e;
};
const line = (e: Element, a: P, b: P) => {
  e.setAttribute('x1', a[0].toFixed(1)); e.setAttribute('y1', a[1].toFixed(1));
  e.setAttribute('x2', b[0].toFixed(1)); e.setAttribute('y2', b[1].toFixed(1));
};

function makeArm(g: Element) {
  const outerUpper = el(g, 'line', { stroke: '#c98a64', 'stroke-width': 19, 'stroke-linecap': 'round' });
  const upper = el(g, 'line', { stroke: '#ebb48e', 'stroke-width': 16, 'stroke-linecap': 'round' });
  const sleeve = el(g, 'line', { stroke: '#0b2545', 'stroke-width': 25, 'stroke-linecap': 'round' });
  const outerFore = el(g, 'line', { stroke: '#c98a64', 'stroke-width': 17, 'stroke-linecap': 'round' });
  const fore = el(g, 'line', { stroke: '#ebb48e', 'stroke-width': 14, 'stroke-linecap': 'round' });
  const cuff = el(g, 'line', { stroke: '#374151', 'stroke-width': 17, 'stroke-linecap': 'round' });
  const glove = el(g, 'g', {});
  el(glove, 'ellipse', { cx: 0, cy: 0, rx: 12, ry: 10, fill: '#4b5563' });
  el(glove, 'ellipse', { cx: 2, cy: -9, rx: 5, ry: 4, fill: '#374151' });
  el(glove, 'path', { d: 'M-4 -6v12M2 -7v14', stroke: '#374151', 'stroke-width': 1.5 });

  return (S: P, T: P, out: 1 | -1) => {
    let dx = T[0] - S[0], dy = T[1] - S[1];
    let d = Math.hypot(dx, dy);
    const max = UPPER + FORE - 1;
    if (d > max) { dx *= max / d; dy *= max / d; d = max; }
    d = Math.max(d, 8);
    const th = Math.atan2(dy, dx);
    const al = Math.acos(Math.min(1, (UPPER * UPPER + d * d - FORE * FORE) / (2 * UPPER * d)));
    const e1: P = [S[0] + UPPER * Math.cos(th + al), S[1] + UPPER * Math.sin(th + al)];
    const e2: P = [S[0] + UPPER * Math.cos(th - al), S[1] + UPPER * Math.sin(th - al)];
    // Šaka gore: lakat napolje. Šaka napred ili dole: lakat dole i blago napolje.
    const up = dy < -10;
    const score = (p: P) => (up ? out * p[0] : p[1] + 0.8 * out * p[0]);
    const E = score(e1) >= score(e2) ? e1 : e2;
    const H: P = [S[0] + dx, S[1] + dy];
    const fa = Math.atan2(H[1] - E[1], H[0] - E[0]);
    const W: P = [H[0] - 11 * Math.cos(fa), H[1] - 11 * Math.sin(fa)];
    const C: P = [H[0] - 15 * Math.cos(fa), H[1] - 15 * Math.sin(fa)];
    line(outerUpper, S, E); line(upper, S, E);
    line(sleeve, S, [S[0] + (E[0] - S[0]) * 0.5, S[1] + (E[1] - S[1]) * 0.5]);
    line(outerFore, E, W); line(fore, E, W); line(cuff, C, W);
    glove.setAttribute('transform', `translate(${H[0].toFixed(1)} ${H[1].toFixed(1)}) rotate(${((fa * 180) / Math.PI - 90).toFixed(1)})`);
  };
}

export type Zoki = {
  /** ruka levo u slici; c = true kad je meta u koordinatama lika */
  a: (T: P, local?: boolean) => void;
  b: (T: P, local?: boolean) => void;
  prop: SVGGElement;
};

/** Postavlja Zokija u <g>: x, y gornji levi ugao, s razmera (lik je 200 x 400). */
export function zoki(g: SVGGElement, x: number, y: number, s: number, propSvg = ''): Zoki {
  g.setAttribute('transform', `translate(${x} ${y}) scale(${s})`);
  el(g, 'use', { href: '#zk-bd', width: 200, height: 400 });
  el(g, 'use', { href: '#zk-hd', x: 45, y: 0, width: 110, height: 110 });
  const prop = el(g, 'g', {}) as SVGGElement;
  prop.innerHTML = propSvg;
  const A = makeArm(el(g, 'g', {}));
  const B = makeArm(el(g, 'g', {}));
  const toLocal = (T: P): P => [(T[0] - x) / s, (T[1] - y) / s];
  const z: Zoki = {
    a: (T, local) => A(SHOULDER_A, local ? T : toLocal(T), -1),
    b: (T, local) => B(SHOULDER_B, local ? T : toLocal(T), 1),
    prop,
  };
  z.a(REST_A, true); z.b(REST_B, true);
  return z;
}

export const ease = (u: number) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Pokreće frame(t) samo dok je element na ekranu. Uz "smanji pokrete" crta jedan kadar. */
export function animateWhileVisible(root: Element, frame: (t: number) => void, still = 0) {
  if (reduceMotion()) { frame(still); return; }
  let visible = false, raf = 0;
  const loop = (ms: number) => { frame(ms / 1000); raf = visible ? requestAnimationFrame(loop) : 0; };
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  }).observe(root);
  frame(still);
}

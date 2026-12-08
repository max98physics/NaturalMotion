import { useMemo } from "react";

/*
 * Opening slide of the talk: name, two facts, and the phase portrait of a
 * pendulum as a drawing on the right (orbits of constant energy
 * H = ω²/2 − cos θ; one of them is marked together with a state on it).
 */

const W = 1160;
const H = 1080;
const CX = 660; // θ = 0
const CY = 540; // ω = 0
const SX = 150; // pixels per radian
const SY = 150; // pixels per rad/s

/** Upper or lower branch ω(θ) = ±sqrt(2 (E + cos θ)) between two angles, as an SVG path. */
function branch(E: number, a: number, b: number, sign: 1 | -1, reverse = false): string {
  const n = 160;
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const th = a + ((b - a) * (reverse ? n - i : i)) / n;
    const om = sign * Math.sqrt(Math.max(0, 2 * (E + Math.cos(th))));
    pts.push(`${(CX + SX * th).toFixed(1)},${(CY - SY * om).toFixed(1)}`);
  }
  return pts.join(" L");
}

/** Closed orbit around θ = 2πk for E < 1. */
function libration(E: number, k: number): string {
  const max = Math.acos(-E);
  const c = 2 * Math.PI * k;
  return `M${branch(E, c - max, c + max, 1)} L${branch(E, c - max, c + max, -1, true)} Z`;
}

function PhasePortrait() {
  const { inner, separatrix, outer, marked, state } = useMemo(() => {
    const from = -CX / SX;
    const to = (W - CX) / SX;
    const inner = [-0.93, -0.76, -0.52, -0.22, 0.48, 0.8].flatMap((E) => [libration(E, 0), libration(E, 1)]);
    const separatrix = [`M${branch(1, from, to, 1)}`, `M${branch(1, from, to, -1)}`];
    const outer = [1.35, 1.9, 2.6, 3.5, 4.6, 5.9].flatMap((E) => [`M${branch(E, from, to, 1)}`, `M${branch(E, from, to, -1)}`]);
    const E0 = 0.12;
    const th0 = -0.9;
    const state = { x: CX + SX * th0, y: CY - SY * Math.sqrt(2 * (E0 + Math.cos(th0))) };
    return { inner, separatrix, outer, marked: libration(E0, 0), state };
  }, []);
  return (
    <svg className="portrait" viewBox={`0 0 ${W} ${H}`} aria-hidden>
      <defs>
        <linearGradient id="portrait-fade" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" />
          <stop offset="0.42" stopColor="#fff" />
        </linearGradient>
        <mask id="portrait-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
          <rect width={W} height={H} fill="url(#portrait-fade)" />
        </mask>
      </defs>
      <g mask="url(#portrait-mask)" fill="none">
        <g className="orbits">
          {inner.map((d, i) => (
            <path key={`i${i}`} d={d} />
          ))}
          {outer.map((d, i) => (
            <path key={`o${i}`} d={d} />
          ))}
        </g>
        <g className="separatrix">
          {separatrix.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <path className="marked" d={marked} />
        <circle className="state" cx={state.x} cy={state.y} r="9" />
      </g>
    </svg>
  );
}

export function Background() {
  return (
    <section className="title-slide">
      <PhasePortrait />
      <div className="who">
        <p className="occasion">Workshop on Machine Intelligence · JKU Linz · 10 December 2026</p>
        <h1>Maximilian Keim</h1>
        <p className="role">Physicist</p>
        <p className="detail">MSc with a focus on computational physics · Innsbruck</p>
      </div>
    </section>
  );
}

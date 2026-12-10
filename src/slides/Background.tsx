import { useMemo } from "react";

/*
 * Opening slide of the talk: the name, and a band of colored wave lines
 * across the full width. The lines are sums of two sines around a common
 * base wave; change the table below to reshape them.
 */

const W = 1920;
const H = 560;

/** One line: scale and offset of the base wave, an own ripple, and how it is drawn. */
interface Line {
  scale: number;
  offset: number;
  amp: number;
  period: number;
  phase: number;
  width: number;
  opacity: number;
}

const LINES: Line[] = [
  { scale: 1.0, offset: 0, amp: 0, period: 1, phase: 0, width: 5, opacity: 1 },
  { scale: 0.5, offset: 96, amp: 16, period: 2600, phase: 0.4, width: 7, opacity: 0.4 },
  { scale: 1.15, offset: -42, amp: 22, period: 2100, phase: 1.1, width: 1.8, opacity: 0.85 },
  { scale: 0.85, offset: 34, amp: 30, period: 1500, phase: 2.2, width: 2.4, opacity: 0.8 },
  { scale: 1.3, offset: -8, amp: 34, period: 1900, phase: 4.0, width: 1.5, opacity: 0.7 },
  { scale: 0.7, offset: -64, amp: 26, period: 2400, phase: 5.2, width: 1.5, opacity: 0.7 },
  { scale: 1.2, offset: 72, amp: 40, period: 1700, phase: 3.1, width: 1.5, opacity: 0.6 },
  { scale: 0.95, offset: -22, amp: 14, period: 1300, phase: 0.9, width: 3, opacity: 0.6 },
];

function linePath(l: Line): string {
  const pts: string[] = [];
  for (let x = -20; x <= W + 20; x += 12) {
    const base = 86 * Math.sin((2 * Math.PI * x) / 1750 + 2.6);
    const y = H / 2 - 10 + l.scale * base + l.offset + l.amp * Math.sin((2 * Math.PI * x) / l.period + l.phase);
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
}

function Waves() {
  const paths = useMemo(() => LINES.map(linePath), []);
  const lines = paths.map((d, i) => <path key={i} d={d} strokeWidth={LINES[i].width} opacity={LINES[i].opacity} />);
  return (
    <svg className="waves" viewBox={`0 0 ${W} ${H}`} aria-hidden>
      <defs>
        <linearGradient id="waves-colors" gradientUnits="userSpaceOnUse" x1="0" x2={W} y1="0" y2="0">
          <stop offset="0" stopColor="#6d5cff" />
          <stop offset="0.2" stopColor="#4a8dff" />
          <stop offset="0.4" stopColor="#3fc4bd" />
          <stop offset="0.52" stopColor="#62d38b" />
          <stop offset="0.68" stopColor="#ecd04a" />
          <stop offset="0.84" stopColor="#f29a3e" />
          <stop offset="1" stopColor="#e24f6c" />
        </linearGradient>
        <filter id="waves-glow" x="-5%" y="-40%" width="110%" height="180%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>
      <g fill="none" stroke="url(#waves-colors)" strokeLinecap="round">
        <g className="glow" filter="url(#waves-glow)">
          {lines}
        </g>
        {lines}
      </g>
    </svg>
  );
}

export function Background() {
  return (
    <section className="title-slide">
      <p className="author">Maximilian Keim</p>
      <h1>Natural Motion</h1>
      <p className="subtitle">Workshop on Machine Intelligence · JKU Linz</p>
      <Waves />
    </section>
  );
}

/** Second slide: the path so far, three stations. */
export function Path() {
  return (
    <section className="text-slide stations">
      <h2>My background</h2>
      <ul>
        <li>Graphic design</li>
        <li>BSc Physics</li>
        <li>MSc Physics, focus on computational methods</li>
      </ul>
    </section>
  );
}

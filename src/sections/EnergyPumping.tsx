import { useEffect, useMemo, useRef, useState } from "react";
import { drawArm } from "../components/drawArm";
import { LegendKey, Placeholder, Segmented, TeX } from "../components/ui";
import { useAnimationLoop, useCanvas, useVisible } from "../lib/canvas";
import { isoline, sampleGrid, strokeSegments } from "../lib/contour";
import { clipToFrame, drawAxes, drawInvalidBands, fmt, makeFrame, polyline, sx, sy } from "../lib/plot";
import { usePalette } from "../lib/theme";
import { DEFAULT_ARM, thetaMax } from "../physics/arm";
import {
  boundaryEnergy,
  dpMax,
  pressuresFromDifference,
  relativeEnergy,
  simulateEnergyControl,
  stationaryEnergy,
} from "../physics/energyControl";

const T = 90;
// phase plane shown beside the plots: angle and angular velocity
const TH: [number, number] = [-0.78, 0.78];
const OM: [number, number] = [-2.1, 2.1];

/** The three cases shown in the talk: target energy in J and gain. */
const EXAMPLES = [
  { id: "small", label: "small swing · Ē = 1.0 J", target: 1.0, gamma: 0.5 },
  { id: "large", label: "large swing · Ē = 1.6 J", target: 1.6, gamma: 0.5 },
  { id: "over", label: "too much gain · γ = 2", target: 1.6, gamma: 2 },
];

export function EnergyPumping() {
  const pal = usePalette();
  const energyPlot = useCanvas(2.4);
  const dpPlot = useCanvas(4.2);
  const arm = useCanvas(0.8);
  const phase = useCanvas(1.18);
  const { ref: wrap, visible } = useVisible<HTMLDivElement>();
  const [example, setExample] = useState("small");
  const { target, gamma } = EXAMPLES.find((e) => e.id === example) ?? EXAMPLES[0];
  const b = 0.3;
  const P = useMemo(() => ({ ...DEFAULT_ARM, b }), [b]);
  const settings = { target, gamma, b };
  const run = useMemo(() => simulateEnergyControl(P, { target, gamma, b }, [0.01, 0], T), [P, target, gamma, b]);
  const Estar = stationaryEnergy(settings);
  const Eedge = boundaryEnergy(P);
  const replay = useRef(0); // replay time in s
  // orbits of the arm without friction and without input: one closed curve per energy
  const orbits = useMemo(() => {
    const g = sampleGrid(141, 141, TH, OM, (th, om) => relativeEnergy(P, th, om));
    // one orbit as a closed path, so that it can be drawn dashed: upper branch, then lower branch
    const closed = (E: number) => {
      const V = (th: number) => relativeEnergy(P, th, 0);
      let lo = 0;
      let hi = 1.2;
      for (let k = 0; k < 40; k++) {
        const mid = (lo + hi) / 2;
        if (V(mid) < E) lo = mid;
        else hi = mid;
      }
      const n = 120;
      const pts: [number, number][] = [];
      for (let k = 0; k <= n; k++) {
        const th = -lo + (2 * lo * k) / n;
        pts.push([th, Math.sqrt(Math.max(0, (2 * (E - V(th))) / (P.m * P.l ** 2)))]);
      }
      return [...pts, ...pts.slice(0, -1).reverse().map(([th, om]): [number, number] => [th, -om])];
    };
    return {
      levels: [0.1, 0.25, 0.45, 0.7, 1.0, 1.3, 1.65, 2.05, 2.5].map((level) => isoline(g, level)),
      target: closed(target),
      settled: Estar > 0 ? closed(Estar) : null,
    };
  }, [P, target, Estar]);

  useEffect(() => {
    replay.current = 0;
  }, [run]);

  const drawStatic = () => {
    const ectx = energyPlot.context();
    if (ectx) {
      const f = makeFrame(energyPlot.size.w, energyPlot.size.h, [0, T], [0, 1.7], { left: 52, right: 12, top: 10, bottom: 40 });
      drawAxes(ectx, f, pal, { xLabel: "t [s]", yLabel: "E [J]" });
      ectx.save();
      clipToFrame(ectx, f);
      const hline = (v: number, color: string, dash: number[]) => {
        ectx.strokeStyle = color;
        ectx.setLineDash(dash);
        ectx.lineWidth = 1.5;
        ectx.beginPath();
        ectx.moveTo(f.left, sy(f, v));
        ectx.lineTo(f.left + f.width, sy(f, v));
        ectx.stroke();
      };
      hline(Eedge, pal.critical, [6, 4]);
      hline(target, pal.ink2, [6, 4]);
      if (Estar > 0) hline(Estar, pal.ink2, [2, 3]);
      ectx.setLineDash([]);
      ectx.strokeStyle = pal.s1;
      ectx.lineWidth = 1.5;
      const step = 20;
      const ts = run.t.filter((_, i) => i % step === 0);
      const Es = run.E.filter((_, i) => i % step === 0);
      polyline(ectx, f, ts, Es);
      ectx.stroke();
      if (run.failedAt !== null) {
        ectx.fillStyle = pal.critical;
        ectx.beginPath();
        ectx.arc(sx(f, run.failedAt), sy(f, run.E[run.E.length - 1]), 5, 0, 2 * Math.PI);
        ectx.fill();
      }
      ectx.restore();
    }
    const dctx = dpPlot.context();
    if (dctx) {
      // scale to the largest command, at least +-0.25 bar, at most the saturation limit
      const peak = run.dp.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
      const lim = Math.min(dpMax(), Math.max(0.25, Math.ceil(peak * 1.2 * 4) / 4));
      const f = makeFrame(dpPlot.size.w, dpPlot.size.h, [0, T], [-lim, lim], { left: 52, right: 12, top: 6, bottom: 30 });
      drawAxes(dctx, f, pal, { yLabel: "u [bar]", yTicks: [-lim, 0, lim] });
      dctx.save();
      clipToFrame(dctx, f);
      dctx.strokeStyle = pal.s2;
      dctx.lineWidth = 1;
      const step = 10;
      polyline(dctx, f, run.t.filter((_, i) => i % step === 0), run.dp.filter((_, i) => i % step === 0));
      dctx.stroke();
      dctx.restore();
    }
  };

  const drawFrame = () => {
    drawStatic();
    const i = Math.min(run.t.length - 1, Math.round(replay.current / 1e-3));
    const actx = arm.context();
    if (actx) drawArm(actx, arm.size.w, arm.size.h, pal, P, { theta: run.theta[i], pressures: pressuresFromDifference(run.dp[i]) });
    const pctx = phase.context();
    if (pctx) {
      const f = makeFrame(phase.size.w, phase.size.h, TH, OM, { left: 46, right: 8, top: 8, bottom: 36 });
      const px = (x: number, y: number): [number, number] => [sx(f, x), sy(f, y)];
      drawAxes(pctx, f, pal, { xLabel: "θ [rad]", yLabel: "θ̇ [rad/s]", grid: false, xTicks: [-0.6, 0, 0.6], yTicks: [-2, 0, 2] });
      pctx.save();
      clipToFrame(pctx, f);
      drawInvalidBands(pctx, f, pal, thetaMax(P));
      pctx.strokeStyle = pal.axis;
      pctx.lineWidth = 1;
      for (const segs of orbits.levels) strokeSegments(pctx, segs, px);
      pctx.strokeStyle = pal.ink2;
      pctx.lineWidth = 1.5;
      pctx.setLineDash([6, 4]);
      const strokeClosed = (pts: [number, number][]) => {
        pctx.beginPath();
        pts.forEach(([x, y], k) => (k ? pctx.lineTo(...px(x, y)) : pctx.moveTo(...px(x, y))));
        pctx.closePath();
        pctx.stroke();
      };
      strokeClosed(orbits.target);
      if (orbits.settled) {
        pctx.setLineDash([2, 3]);
        strokeClosed(orbits.settled);
      }
      pctx.setLineDash([]);
      // the last seconds of the motion and the current state
      pctx.strokeStyle = pal.s1;
      pctx.lineWidth = 2;
      pctx.beginPath();
      for (let k = Math.max(0, i - 2500); k <= i; k += 10) {
        const [x, y] = px(run.theta[k], run.omega[k]);
        if (k === Math.max(0, i - 2500)) pctx.moveTo(x, y);
        else pctx.lineTo(x, y);
      }
      pctx.stroke();
      pctx.fillStyle = pal.s1;
      pctx.beginPath();
      pctx.arc(sx(f, run.theta[i]), sy(f, run.omega[i]), 4.5, 0, 2 * Math.PI);
      pctx.fill();
      // name the two marked orbits at their top
      pctx.font = "12px system-ui, -apple-system, sans-serif";
      pctx.textAlign = "center";
      const top = (E: number) => Math.sqrt((2 * E) / (P.m * P.l ** 2));
      const name = (text: string, E: number) => {
        const x = sx(f, 0);
        const y = sy(f, top(E)) + 4;
        const w = pctx.measureText(text).width + 8;
        pctx.fillStyle = pal.surface;
        pctx.fillRect(x - w / 2, y - 12, w, 16);
        pctx.fillStyle = pal.ink;
        pctx.fillText(text, x, y);
      };
      name("Ē", target);
      if (orbits.settled) name("E*", Estar);
      pctx.restore();
    }
    // replay cursor in the energy plot
    const ectx = energyPlot.size.w ? energyPlot.ref.current?.getContext("2d") : null;
    if (ectx) {
      const f = makeFrame(energyPlot.size.w, energyPlot.size.h, [0, T], [0, 1.7], { left: 52, right: 12, top: 10, bottom: 40 });
      ectx.strokeStyle = pal.muted;
      ectx.lineWidth = 1;
      ectx.beginPath();
      ectx.moveTo(sx(f, run.t[i]), f.top);
      ectx.lineTo(sx(f, run.t[i]), f.top + f.height);
      ectx.stroke();
    }
  };

  useAnimationLoop(visible, (dt) => {
    replay.current += dt;
    const end = run.failedAt ?? T;
    if (replay.current > end + 1.5) replay.current = 0;
    drawFrame();
  });
  useEffect(drawFrame);

  // mean energy over the last two 5 s windows: settled if they agree
  const mean = (a: number[]) => a.reduce((s, e) => s + e, 0) / a.length;
  const settled = run.failedAt === null ? mean(run.E.slice(-5000)) : NaN;
  const before = run.failedAt === null ? mean(run.E.slice(-10000, -5000)) : NaN;
  const isSettled = Math.abs(settled - before) < 0.03 * Math.max(settled, 0.05);

  return (
    <section id="energy">
      <h2>
        <span className="num">2</span>Swing: a controller sets the energy
      </h2>
      <div className="prose">
        <Placeholder
          points={[
            "Keep the pressure sum at 5 bar (fixed stiffness) and use the difference Δp as the input: τ_m = −K θ + c_Δ Δp",
            "Energy relative to the upright rest state; the controller pushes in the direction of motion while E < Ē",
            "Lyapunov argument with V = ½ (Ē − E)²; the upright rest state becomes repelling",
            "Friction balances the injected power at E* = Ē − b/γ",
            "Above the energy of the valid-range edge the arm hits its limits",
          ]}
        />
        <TeX block>{String.raw`E = \tfrac12 m l^2\dot\theta^2 + \tfrac12 K\theta^2 + m g l\,(\cos\theta - 1),\qquad \dot E = (c\,u - b\,\dot\theta)\,\dot\theta`}</TeX>
        <TeX block>{String.raw`c\,u = \gamma\,(\bar E - E)\,\dot\theta \quad\Longrightarrow\quad E \;\to\; \bar E - b/\gamma`}</TeX>
      </div>
      <div className="figure" ref={wrap}>
        <div className="controls">
          <Segmented
            label="example"
            value={example}
            onChange={setExample}
            options={EXAMPLES.map((e) => ({ value: e.id, label: e.label }))}
          />
        </div>
        <div className="figure-grid">
          <div>
            <canvas ref={energyPlot.ref} className="plot" role="img" aria-label="Energy over time" />
            <canvas ref={dpPlot.ref} className="plot" role="img" aria-label="Pressure difference over time" />
            <div className="legend">
              <LegendKey kind="line" color={pal.s1} label="energy E" />
              <LegendKey kind="dash" color={pal.ink2} label="target Ē and prediction E*" />
              <LegendKey kind="dash" color={pal.critical} label="edge of the valid range" />
              <LegendKey kind="line" color={pal.s2} label="input u = p₁ − p₂" />
            </div>
          </div>
          <div>
            <canvas ref={arm.ref} className="plot" role="img" aria-label="Arm replaying the simulation" />
          </div>
        </div>
        <div className={`status ${run.failedAt !== null ? "fail" : isSettled ? "ok" : ""}`}>
          {run.failedAt !== null
            ? `Leaves the valid range after ${fmt(run.failedAt, 2)} s.`
            : isSettled
              ? `Settles at E ≈ ${fmt(settled, 3)} J.`
              : `Not settled after ${T} s, E ≈ ${fmt(settled, 3)} J.`}
        </div>
        <div className="phase-inset">
          <canvas ref={phase.ref} className="plot" role="img" aria-label="Phase plane with one closed orbit per energy" />
          <p className="caption">Each closed orbit is one energy. Setting the energy picks the orbit.</p>
        </div>
      </div>
    </section>
  );
}

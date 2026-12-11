import { useEffect, useMemo, useRef, useState } from "react";
import { drawArm } from "../components/drawArm";
import { LegendKey, Segmented, TeX } from "../components/ui";
import { useAnimationLoop, useCanvas, useVisible } from "../lib/canvas";
import { isoline, sampleGrid, strokeSegments } from "../lib/contour";
import { clipToFrame, drawAxes, drawInvalidBands, fmt, makeFrame, polyline, sx, sy } from "../lib/plot";
import { usePalette } from "../lib/theme";
import { DEFAULT_ARM, thetaMax } from "../physics/arm";
import { pressuresFromDifference, relativeEnergy } from "../physics/energyControl";
import { rmsInput, shapes, simulateShaped } from "../physics/shaping";

const T = 30;
const GAMMA = 1;
const B = 0.3;
// same phase plane as on the Swing slide
const TH: [number, number] = [-0.78, 0.78];
const OM: [number, number] = [-2.1, 2.1];
// one scale for the input in every example, so that the effort can be compared
const U_LIM = 2.5;

/**
 * Backup: motions that are not natural ones. The controller replaces the arm's
 * own potential by a chosen one and holds its level; the input shows what that costs.
 */
export function CustomMotion() {
  const pal = usePalette();
  const anglePlot = useCanvas(2.4);
  const dpPlot = useCanvas(4.2);
  const arm = useCanvas(0.8);
  const phase = useCanvas(1.3);
  const { ref: wrap, visible } = useVisible<HTMLDivElement>();
  const P = useMemo(() => ({ ...DEFAULT_ARM, b: B }), []);
  const all = useMemo(() => shapes(P), [P]);
  const [example, setExample] = useState(all[0].id);
  const shape = all.find((s) => s.id === example) ?? all[0];
  const run = useMemo(() => simulateShaped(P, B, shape, GAMMA, T), [P, shape]);
  const rms = useMemo(() => rmsInput(run), [run]);
  const replay = useRef(0); // replay time in s
  const tMax = thetaMax(P);

  // grey: the arm's own orbits; dashed: the orbit this example asks for
  const orbits = useMemo(() => {
    const g = sampleGrid(141, 141, TH, OM, (th, om) => relativeEnergy(P, th, om));
    const I = P.m * P.l ** 2;
    const inside: number[] = [];
    for (let k = 0; k <= 1200; k++) {
      const th = TH[0] + ((TH[1] - TH[0]) * k) / 1200;
      if (shape.W(th) <= shape.level) inside.push(th);
    }
    const upper = inside.map((th): [number, number] => [th, Math.sqrt(Math.max(0, (2 * (shape.level - shape.W(th))) / I))]);
    return {
      levels: [0.1, 0.25, 0.45, 0.7, 1.0, 1.3, 1.65, 2.05, 2.5].map((level) => isoline(g, level)),
      target: [...upper, ...upper.slice().reverse().map(([th, om]): [number, number] => [th, -om])],
    };
  }, [P, shape]);

  useEffect(() => {
    replay.current = 0;
  }, [run]);

  const angleFrame = () => makeFrame(anglePlot.size.w, anglePlot.size.h, [0, T], [-0.7, 0.7], { left: 52, right: 12, top: 10, bottom: 40 });

  const drawStatic = () => {
    const actx = anglePlot.context();
    if (actx) {
      const f = angleFrame();
      drawAxes(actx, f, pal, { xLabel: "t [s]", yLabel: "θ [rad]", yTicks: [-0.6, 0, 0.6] });
      actx.save();
      clipToFrame(actx, f);
      actx.strokeStyle = pal.critical;
      actx.setLineDash([6, 4]);
      actx.lineWidth = 1.5;
      for (const v of [tMax, -tMax]) {
        actx.beginPath();
        actx.moveTo(f.left, sy(f, v));
        actx.lineTo(f.left + f.width, sy(f, v));
        actx.stroke();
      }
      actx.setLineDash([]);
      actx.strokeStyle = pal.s1;
      actx.lineWidth = 1.5;
      const step = 10;
      polyline(actx, f, run.t.filter((_, i) => i % step === 0), run.theta.filter((_, i) => i % step === 0));
      actx.stroke();
      actx.restore();
    }
    const dctx = dpPlot.context();
    if (dctx) {
      const f = makeFrame(dpPlot.size.w, dpPlot.size.h, [0, T], [-U_LIM, U_LIM], { left: 52, right: 12, top: 6, bottom: 30 });
      drawAxes(dctx, f, pal, { yLabel: "u [bar]", yTicks: [-2, 0, 2] });
      dctx.save();
      clipToFrame(dctx, f);
      dctx.strokeStyle = pal.s2;
      dctx.lineWidth = 1.2;
      const step = 10;
      polyline(dctx, f, run.t.filter((_, i) => i % step === 0), run.dp.filter((_, i) => i % step === 0));
      dctx.stroke();
      dctx.restore();
    }
  };

  const drawFrame = () => {
    drawStatic();
    const i = Math.min(run.t.length - 1, Math.round(replay.current / 1e-3));
    const armCtx = arm.context();
    if (armCtx) drawArm(armCtx, arm.size.w, arm.size.h, pal, P, { theta: run.theta[i], pressures: pressuresFromDifference(run.dp[i]) });
    const pctx = phase.context();
    if (pctx) {
      const f = makeFrame(phase.size.w, phase.size.h, TH, OM, { left: 46, right: 8, top: 8, bottom: 36 });
      const px = (x: number, y: number): [number, number] => [sx(f, x), sy(f, y)];
      drawAxes(pctx, f, pal, { xLabel: "θ [rad]", yLabel: "θ̇ [rad/s]", grid: false, xTicks: [-0.6, 0, 0.6], yTicks: [-2, 0, 2] });
      pctx.save();
      clipToFrame(pctx, f);
      drawInvalidBands(pctx, f, pal, tMax);
      pctx.strokeStyle = pal.axis;
      pctx.lineWidth = 1;
      for (const segs of orbits.levels) strokeSegments(pctx, segs, px);
      pctx.strokeStyle = pal.ink;
      pctx.lineWidth = 1.8;
      pctx.setLineDash([6, 4]);
      pctx.beginPath();
      orbits.target.forEach(([x, y], k) => (k ? pctx.lineTo(...px(x, y)) : pctx.moveTo(...px(x, y))));
      pctx.closePath();
      pctx.stroke();
      pctx.setLineDash([]);
      pctx.strokeStyle = pal.s1;
      pctx.lineWidth = 2;
      pctx.beginPath();
      const from = Math.max(0, i - 2500);
      for (let k = from; k <= i; k += 10) {
        const [x, y] = px(run.theta[k], run.omega[k]);
        if (k === from) pctx.moveTo(x, y);
        else pctx.lineTo(x, y);
      }
      pctx.stroke();
      pctx.fillStyle = pal.s1;
      pctx.beginPath();
      pctx.arc(sx(f, run.theta[i]), sy(f, run.omega[i]), 4.5, 0, 2 * Math.PI);
      pctx.fill();
      pctx.restore();
    }
    // replay cursor in the angle plot
    const cctx = anglePlot.size.w ? anglePlot.ref.current?.getContext("2d") : null;
    if (cctx) {
      const f = angleFrame();
      cctx.strokeStyle = pal.muted;
      cctx.lineWidth = 1;
      cctx.beginPath();
      cctx.moveTo(sx(f, run.t[i]), f.top);
      cctx.lineTo(sx(f, run.t[i]), f.top + f.height);
      cctx.stroke();
    }
  };

  useAnimationLoop(visible, (dt) => {
    replay.current += dt;
    if (replay.current > T + 1.5) replay.current = 0;
    drawFrame();
  });
  useEffect(drawFrame);

  return (
    <section id="custom">
      <h2>
        <span className="num">2.3</span>Custom motions: what they cost
      </h2>
      <div className="prose">
        <TeX block>{String.raw`c\,u = \big[\,K\theta - m g l\sin\theta + b\,\dot\theta - W'(\theta)\,\big] + \gamma\,(\bar h - H)\,\dot\theta, \qquad H = \tfrac12 m l^2\dot\theta^2 + W(\theta)`}</TeX>
      </div>
      <div className="figure" ref={wrap}>
        <div className="controls">
          <Segmented label="motion" value={example} onChange={setExample} options={all.map((s) => ({ value: s.id, label: s.label }))} />
        </div>
        <div className="figure-grid">
          <div>
            <canvas ref={anglePlot.ref} className="plot" role="img" aria-label="Angle over time" />
            <canvas ref={dpPlot.ref} className="plot" role="img" aria-label="Pressure difference over time" />
            <div className="legend">
              <LegendKey kind="line" color={pal.s1} label="angle θ" />
              <LegendKey kind="dash" color={pal.critical} label="edge of the valid range" />
              <LegendKey kind="line" color={pal.s2} label={`input u = p₁ − p₂, rms over the last 10 s: ${fmt(rms, 2)} bar`} />
            </div>
          </div>
          <div>
            <canvas ref={arm.ref} className="plot" role="img" aria-label="Arm replaying the simulation" />
          </div>
        </div>
        <div className="phase-inset">
          <canvas ref={phase.ref} className="plot" role="img" aria-label="Phase plane: the arm's own orbits and the orbit asked for" />
          <p className="caption">Grey: the arm's own orbits. Dashed: the orbit asked for.</p>
        </div>
      </div>
    </section>
  );
}

import { armRhs, gravityStiffness, stiffness, thetaMax, type ArmParams } from "./arm";
import { cDelta, dpMax, pressuresFromDifference } from "./energyControl";
import { rk4Step, type Vec } from "./integrate";

/**
 * Motions that are not natural ones: the controller replaces the arm's own
 * potential by a chosen potential W and then holds the level h of
 * H = 1/2 m l^2 theta_dot^2 + W(theta), with the same Lyapunov design as the
 * energy controller.
 */
export interface Shape {
  id: string;
  label: string;
  W: (theta: number) => number;
  dW: (theta: number) => number;
  level: number; // target value of H [J]
  y0: Vec;
}

const K0 = (P: ArmParams) => stiffness(P, pressuresFromDifference(0));

/** Small-amplitude stiffness of the arm around the upright posture. */
export const naturalStiffness = (P: ArmParams) => K0(P) - gravityStiffness(P);

/** The arm's own potential, zero at the upright posture. */
export const naturalPotential = (P: ArmParams) => ({
  W: (th: number) => 0.5 * K0(P) * th * th + gravityStiffness(P) * (Math.cos(th) - 1),
  dW: (th: number) => K0(P) * th - gravityStiffness(P) * Math.sin(th),
});

export const shapedLevel = (P: ArmParams, s: Shape, theta: number, omega: number) =>
  0.5 * P.m * P.l ** 2 * omega ** 2 + s.W(theta);

/**
 * c u = [K theta - m g l sin(theta) + b theta_dot - W'(theta)] + gamma (h - H) theta_dot,
 * returned as the pressure difference in bar, clipped to the valve range.
 */
export function shapedInput(P: ArmParams, b: number, s: Shape, gamma: number, theta: number, omega: number) {
  const nat = naturalPotential(P);
  const H = shapedLevel(P, s, theta, omega);
  const tau = nat.dW(theta) + b * omega - s.dW(theta) + gamma * (s.level - H) * omega;
  const lim = dpMax();
  return Math.max(-lim, Math.min(lim, tau / cDelta(P)));
}

export interface ShapedRun {
  t: number[];
  theta: number[];
  omega: number[];
  H: number[];
  dp: number[];
  failedAt: number | null;
}

export function simulateShaped(P: ArmParams, b: number, s: Shape, gamma: number, T = 30, dt = 1e-3): ShapedRun {
  const run: ShapedRun = { t: [], theta: [], omega: [], H: [], dp: [], failedAt: null };
  const tMax = thetaMax(P);
  let y = s.y0;
  const n = Math.round(T / dt);
  for (let i = 0; i <= n; i++) {
    const t = i * dt;
    const dp = shapedInput(P, b, s, gamma, y[0], y[1]);
    run.t.push(t);
    run.theta.push(y[0]);
    run.omega.push(y[1]);
    run.H.push(shapedLevel(P, s, y[0], y[1]));
    run.dp.push(dp);
    if (Math.abs(y[0]) > tMax) {
      run.failedAt = t;
      break;
    }
    y = rk4Step(armRhs(P, pressuresFromDifference(dp), b), y, t, dt);
  }
  return run;
}

/** Root mean square of the input over the last `seconds` of a run [bar]. */
export function rmsInput(run: ShapedRun, seconds = 10, dt = 1e-3) {
  const from = Math.max(0, run.dp.length - Math.round(seconds / dt));
  let sum = 0;
  for (let i = from; i < run.dp.length; i++) sum += run.dp[i] ** 2;
  return Math.sqrt(sum / (run.dp.length - from));
}

/** The motions shown on the slide. Amplitudes are chosen to stay inside the valid range. */
export function shapes(P: ArmParams): Shape[] {
  const nat = naturalPotential(P);
  const k = naturalStiffness(P);
  const A = 0.3;
  const fast = 4 * k; // twice the natural frequency
  const centre = 0.25;
  const swing = 0.2;
  const k4 = 0.5 / 0.4 ** 4; // level 0.5 J at +-0.4 rad
  return [
    { id: "natural", label: "natural swing", W: nat.W, dW: nat.dW, level: nat.W(A), y0: [0.02, 0.2] },
    {
      id: "fast",
      label: "same size, twice as fast",
      W: (th) => 0.5 * fast * th * th,
      dW: (th) => fast * th,
      level: 0.5 * fast * A * A,
      y0: [0.02, 0.2],
    },
    {
      id: "side",
      label: "swing around 0.25 rad",
      W: (th) => 0.5 * k * (th - centre) ** 2,
      dW: (th) => k * (th - centre),
      level: 0.5 * k * swing * swing,
      y0: [0, 0],
    },
    {
      id: "flat",
      label: "steady speed, quick turns",
      W: (th) => k4 * th ** 4,
      dW: (th) => 4 * k4 * th ** 3,
      level: 0.5,
      y0: [0.02, 0.2],
    },
  ];
}

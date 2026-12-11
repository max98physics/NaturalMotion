import { describe, expect, it } from "vitest";
import { DEFAULT_ARM, thetaMax } from "./arm";
import { dpMax } from "./energyControl";
import { rmsInput, shapes, simulateShaped } from "./shaping";

describe("shaped motions", () => {
  const b = 0.3;
  const P = { ...DEFAULT_ARM, b };
  const runs = shapes(P).map((s) => ({ s, run: simulateShaped(P, b, s, 1, 30) }));

  it("every motion reaches its level and stays in the valid range", () => {
    for (const { s, run } of runs) {
      expect(run.failedAt, s.id).toBeNull();
      const last = run.H.slice(-2000);
      for (const h of last) expect(Math.abs(h - s.level) / s.level, s.id).toBeLessThan(0.02);
      expect(Math.max(...run.theta.map(Math.abs)), s.id).toBeLessThan(thetaMax(P));
      expect(Math.max(...run.dp.map(Math.abs)), s.id).toBeLessThan(dpMax());
    }
  });

  it("the natural swing is cheap, the others are not", () => {
    const rms = Object.fromEntries(runs.map(({ s, run }) => [s.id, rmsInput(run)]));
    expect(rms.natural).toBeLessThan(0.1);
    expect(rms.fast).toBeGreaterThan(10 * rms.natural);
    expect(rms.side).toBeGreaterThan(5 * rms.natural);
    expect(rms.flat).toBeGreaterThan(5 * rms.natural);
  });

  it("twice as fast: the period halves", () => {
    const period = (th: number[]) => {
      const ups: number[] = [];
      for (let i = 20000; i < th.length - 1; i++) if (th[i] < 0 && th[i + 1] >= 0) ups.push(i * 1e-3);
      return (ups[ups.length - 1] - ups[0]) / (ups.length - 1);
    };
    const nat = period(runs[0].run.theta);
    const fast = period(runs[1].run.theta);
    expect(nat / fast).toBeGreaterThan(1.9);
    expect(nat / fast).toBeLessThan(2.15);
  });
});

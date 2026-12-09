/*
 * Two slides around the worked example: what a controller for natural motion
 * has to be able to do (three small phase-plane sketches), and the open questions.
 */

const W = 420;
const H = 280;
const CX = W / 2;
const CY = H / 2;

/** Axes of a small phase plane: angle to the right, angular velocity upwards. */
function Plane({ children }: { children: React.ReactNode }) {
  return (
    <svg className="picto" viewBox={`0 0 ${W} ${H}`} aria-hidden>
      <g className="axes">
        <path d={`M24,${CY} H${W - 24} M${CX},16 V${H - 16}`} />
        <text x={W - 26} y={CY - 10} textAnchor="end">
          θ
        </text>
        <text x={CX + 12} y={30}>
          θ̇
        </text>
      </g>
      {children}
    </svg>
  );
}

/** A trajectory that spirals into the point (cx, CY). */
function spiral(cx: number, r0: number, turns: number): string {
  const pts: string[] = [];
  const n = 240;
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * turns * 2 * Math.PI;
    const r = r0 * Math.exp(-0.16 * t);
    pts.push(`${(cx + 1.35 * r * Math.cos(t)).toFixed(1)},${(CY + r * Math.sin(t)).toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
}

export function ThreeSkills() {
  return (
    <section className="text-slide skills">
      <h2>What do we need to be able to do?</h2>
      <div className="cols three">
        <div>
          <Plane>
            <path className="traj" d={spiral(CX, 96, 3.2)} />
            <circle className="goal" cx={CX} cy={CY} r="8" />
          </Plane>
          <h3>
            <span className="num">1</span>Hold
          </h3>
          <p>A posture is a stable point. A push dies out by itself.</p>
        </div>
        <div>
          <Plane>
            <ellipse className="orbit faint" cx={CX} cy={CY} rx="62" ry="44" />
            <ellipse className="orbit" cx={CX} cy={CY} rx="140" ry="100" />
            <path className="arrow" d={`M${CX + 70},${CY} H${CX + 122}`} markerEnd="url(#picto-arrow)" />
          </Plane>
          <h3>
            <span className="num">2</span>Swing
          </h3>
          <p>A rhythmic motion is a closed orbit. Its size is its energy.</p>
        </div>
        <div>
          <Plane>
            <defs>
              <marker id="picto-arrow" viewBox="0 0 10 10" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" className="head" />
              </marker>
            </defs>
            <ellipse className="funnel a" cx={CX - 92} cy={CY} rx="92" ry="80" />
            <ellipse className="funnel c" cx={CX} cy={CY} rx="92" ry="80" />
            <ellipse className="funnel b" cx={CX + 92} cy={CY} rx="92" ry="80" />
            <path className="traj" d={`M${CX - 92},${CY} C${CX - 60},${CY - 70} ${CX - 14},${CY - 40} ${CX},${CY} C${CX + 14},${CY + 40} ${CX + 60},${CY + 70} ${CX + 92},${CY}`} />
            <circle className="goal" cx={CX - 92} cy={CY} r="7" />
            <circle className="goal" cx={CX} cy={CY} r="7" />
            <circle className="goal" cx={CX + 92} cy={CY} r="7" />
            <g className="labels">
              <text x={CX - 92} y={CY + 34} textAnchor="middle">
                A
              </text>
              <text x={CX} y={CY - 20} textAnchor="middle">
                C
              </text>
              <text x={CX + 92} y={CY - 20} textAnchor="middle">
                B
              </text>
            </g>
          </Plane>
          <h3>
            <span className="num">3</span>Switch
          </h3>
          <p>From one motion to the next, through regions that are known to be safe.</p>
        </div>
      </div>
    </section>
  );
}

export function OpenQuestions() {
  return (
    <section className="text-slide questions">
      <h2>Open questions</h2>
      <ol>
        <li>
          <strong>External forces.</strong> All of this is for an arm that stands by itself. What happens when a force acts from
          outside?
          <span className="note">A slow force shifts the equilibrium. A push tests the funnel. Contact changes the dynamics.</span>
        </li>
        <li>
          <strong>Beyond soft robots.</strong> A motor can imitate a spring by control. Is that enough for natural motion, or does the
          body need real elasticity?
        </li>
        <li>
          <strong>Beyond humanoids.</strong> Robots built for one medium: on land, in water, in the air.
        </li>
        <li>
          <strong>Design.</strong> How do we build a body whose natural motions already are the stable behaviour? A dead fish can hold
          its place in a vortex wake, without any control.
        </li>
      </ol>
    </section>
  );
}

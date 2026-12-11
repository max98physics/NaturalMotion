/*
 * Two slides around the worked example: what a controller for natural motion
 * has to be able to do (three small phase-plane sketches), and the open questions.
 */

import { TeX } from "../components/ui";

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
          <strong>From swing to swing.</strong> How do I get from an oscillation around A to an oscillation around B?
          <span className="note">
            Idea: the funnel becomes a band of energies around the orbit at B. Switch the set point once the state is inside, best
            where the two orbits cross. The energy controller does the rest.
          </span>
        </li>
        <li>
          <strong>External forces.</strong> What if many forces act from outside and keep changing? Then equilibria, orbits and
          funnels all have to be computed again.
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
          <strong>Design.</strong> How do we build a body whose natural motions already are the stable behaviour?
        </li>
      </ol>
    </section>
  );
}

/**
 * Sketch of a state space with two eigenmanifolds: two surfaces that meet in the
 * equilibrium, each covered by closed orbits. `mode` chooses what is marked on top.
 */
function Sheets({ mode }: { mode: "pull" | "switch" }) {
  const cx = 380;
  const cy = 300;
  const ring1 = [62, 112, 162, 212];
  const ring2 = [52, 98, 144, 190];
  return (
    <svg className="sheets" viewBox="0 0 760 580" aria-hidden>
      <defs>
        <marker id={`sheets-arrow-${mode}`} viewBox="0 0 10 10" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
          <path d="M0,1 L9,5 L0,9 Z" className="head" />
        </marker>
      </defs>
      <g transform={`rotate(-16 ${cx} ${cy})`} className="sheet one">
        <ellipse className="face" cx={cx} cy={cy} rx={ring1[3]} ry={ring1[3] * 0.36} />
        {ring1.map((r, i) => (
          <ellipse key={r} className={i === 2 ? "orbit marked" : "orbit"} cx={cx} cy={cy} rx={r} ry={r * 0.36} />
        ))}
      </g>
      <g transform={`rotate(22 ${cx} ${cy})`} className="sheet two">
        <ellipse className="face" cx={cx} cy={cy} rx={ring2[3] * 0.4} ry={ring2[3]} />
        {ring2.map((r, i) => (
          <ellipse key={r} className={mode === "switch" && i === 2 ? "orbit marked" : "orbit"} cx={cx} cy={cy} rx={r * 0.4} ry={r} />
        ))}
      </g>
      <path className="leader" d={`M${cx - 8},${cy + 10} L${cx - 150},${cy + 212}`} />
      <circle className="goal" cx={cx} cy={cy} r="8" />
      <g className="labels">
        <text x={cx + 222} y={cy - 78}>
          mode 1
        </text>
        <text x={cx - 150} y={cy - 196}>
          mode 2
        </text>
        <text x={cx - 300} y={cy + 236} className="quiet">
          equilibrium: the surfaces meet here
        </text>
      </g>
      {mode === "pull" ? (
        <g>
          <circle className="state" cx="660" cy="430" r="9" />
          <path className="arrow dashed" d="M648,422 C610,404 574,380 548,350" markerEnd="url(#sheets-arrow-pull)" />
          <text className="quiet" x="748" y="470" textAnchor="end">
            a state beside the surface
          </text>
        </g>
      ) : (
        <g>
          <path className="arrow" d="M530,250 C520,150 470,110 410,150" markerEnd="url(#sheets-arrow-switch)" />
          <text className="mark" x="520" y="140">
            ?
          </text>
        </g>
      )}
    </svg>
  );
}

/** After the demo: what changes with more joints. From the literature, concept only. */
export function ManyJoints() {
  return (
    <section className="text-slide beyond">
      <h2>More joints: one surface per mode</h2>
      <div className="cols">
        <ul>
          <li>
            Each mode is a two-dimensional surface in state space, an <strong>eigenmanifold</strong>. On it lie periodic orbits, ordered
            by energy.
          </li>
          <li>With one joint the surface is the whole phase plane. With more joints it is thin: most states lie beside it.</li>
          <li>
            A controller with two terms: one pulls the state onto the surface, one sets the energy. On the target orbit both are zero.
          </li>
        </ul>
        <div>
          <Sheets mode="pull" />
          <p className="caption">
            Albu-Schäffer, Della Santina 2020 · Della Santina, Albu-Schäffer 2021 (simulated on an arm with three joints)
          </p>
        </div>
      </div>
    </section>
  );
}

/** The step the research plan is about: going from one eigenmanifold to another. */
export function SwitchManifolds() {
  return (
    <section className="text-slide beyond">
      <h2>My main research questions</h2>
      <div className="cols">
        <div>
          <ol>
            <li>
              <strong>How do you compute the eigenmanifolds, and can you learn them?</strong>
            </li>
            <li>
              <strong>How do you switch between them?</strong> I want to try different methods, also learning: through the equilibrium, through
              funnels, or learning when to switch.
            </li>
          </ol>
          <p className="next-step">
            <span className="hl">My next step</span> Reproduce the results of the paper for a two-joint arm and try to learn the transition between the two eigenmanifolds.
          </p>
        </div>
        <Sheets mode="switch" />
      </div>
    </section>
  );
}

/** Sketch for the Lyapunov slide: V over the energy, a bowl with its lowest point at the target. */
function Bowl() {
  const w = 560;
  const h = 400;
  const x0 = 60;
  const y0 = 330;
  const xe = 330; // target energy
  const a = 0.0042;
  const pts: string[] = [];
  for (let x = 90; x <= 540; x += 6) pts.push(`${x},${(y0 - 12 - a * (x - xe) ** 2).toFixed(1)}`);
  const bx = 150;
  const by = y0 - 12 - a * (bx - xe) ** 2;
  // the way down, drawn just inside the bowl
  const roll: string[] = [];
  for (let x = bx + 34; x <= xe - 34; x += 8) roll.push(`${x},${(y0 - 12 - a * (x - xe) ** 2 - 30).toFixed(1)}`);
  return (
    <svg className="bowl" viewBox={`0 0 ${w} ${h}`} role="img" aria-label="The Lyapunov function is a bowl over the energy with its lowest point at the target energy">
      <defs>
        <marker id="bowl-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="head" />
        </marker>
      </defs>
      <path className="axis" d={`M${x0},${y0} H${w - 10} M${x0},${y0} V30`} />
      <text className="lab" x={w - 14} y={y0 + 34} textAnchor="end">
        energy E
      </text>
      <text className="lab" x={x0 + 14} y={44}>
        Ṽ
      </text>
      <path className="tick" d={`M${xe},${y0 - 12} V${y0 + 8}`} />
      <text className="lab" x={xe} y={y0 + 34} textAnchor="middle">
        Ē
      </text>
      <polyline className="curve" points={pts.join(" ")} />
      <polyline className="roll" points={roll.join(" ")} markerEnd="url(#bowl-arrow)" />
      <circle className="ball" cx={bx} cy={by - 13} r={13} />
    </svg>
  );
}

/** Sketch for the Lyapunov slide: the phase plane with one closed orbit per energy, the target orbit marked. */
function Orbits() {
  const cx = 290;
  const cy = 160;
  const ax = 46; // half axes of the innermost ring
  const ay = 27;
  const rings = [1, 1.9, 2.8, 3.7];
  const goal = 2.8;
  // the way from the inner orbit to the target orbit, clockwise as in the phase plane
  const way: string[] = [];
  const turns = 1.62 * Math.PI;
  for (let k = 0; k <= 60; k++) {
    const phi = -(turns * k) / 60;
    const a = 1 + ((goal - 0.16 - 1) * k) / 60;
    way.push(`${(cx + a * ax * Math.cos(phi)).toFixed(1)},${(cy - a * ay * Math.sin(phi)).toFixed(1)}`);
  }
  return (
    <svg className="bowl orbits" viewBox="0 0 560 330" role="img" aria-label="Phase plane: one closed orbit per energy, the target orbit marked">
      <defs>
        <marker id="orbit-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="head" />
        </marker>
      </defs>
      <path className="axis" d={`M70,${cy} H520 M${cx},312 V10`} />
      <text className="lab" x={524} y={cy + 30} textAnchor="end">
        θ
      </text>
      <text className="lab" x={cx + 12} y={26}>
        θ̇
      </text>
      {rings.map((k) => (
        <ellipse key={k} className={k === goal ? "goal" : "ring"} cx={cx} cy={cy} rx={k * ax} ry={k * ay} />
      ))}
      <text className="lab" x={cx + goal * ax + 10} y={cy - 12}>
        Ē
      </text>
      <polyline className="roll" points={way.join(" ")} markerEnd="url(#orbit-arrow)" />
      <circle className="ball" cx={cx + ax} cy={cy} r={11} />
    </svg>
  );
}

/** After "2 Swing": how the energy controller is found, in three steps. */
export function LyapunovDesign() {
  return (
    <section className="text-slide design">
      <h2>
        <span className="num">2.1</span>How the controller is found: Lyapunov design
      </h2>
      <p className="conditions">
        A Lyapunov function has to meet two conditions: <TeX>{String.raw`\tilde V > 0`}</TeX> away from the target, and{" "}
        <TeX>{String.raw`\dot{\tilde V} \le 0`}</TeX> along every motion.
      </p>
      <div className="cols">
        <ol>
          <li>
            <p>
              <strong>The natural motions are closed orbits, one per energy.</strong> Energy picks the motion, so measure the distance to the target energy:
            </p>
            <TeX block>{String.raw`\tilde V = \tfrac12\,(\bar E - E)^2 \;\ge\; 0`}</TeX>
          </li>
          <li>
            <p>
              <strong>See how the input changes it.</strong> Take the energy balance and leave friction aside for now:
            </p>
            <TeX block>{String.raw`\dot E = c\,u\,\dot\theta \quad\Longrightarrow\quad \dot{\tilde V} = -(\bar E - E)\,\dot\theta\; c\,u`}</TeX>
          </li>
          <li>
            <p>
              <strong>
                Choose the input so that <TeX>{String.raw`\tilde V`}</TeX> can only fall.
              </strong>{" "}
              The simplest choice:
            </p>
            <TeX block>{String.raw`c\,u = \gamma\,(\bar E - E)\,\dot\theta \quad\Longrightarrow\quad \dot{\tilde V} = -\gamma\,(\bar E - E)^2\,\dot\theta^2 \;\le\; 0`}</TeX>
          </li>
        </ol>
        <div className="sketches">
          <Orbits />
          <Bowl />
        </div>
      </div>
      <p className="takeaway">
        Push in the direction of motion while the energy is too low, brake when it is too high. The two pressures follow from u. With friction the arm settles slightly lower, at E* = Ē − b/γ.
      </p>
    </section>
  );
}

/** Backup after the Lyapunov slide: how the funnels of "3 Switch" are computed, with the numbers. */
export function FunnelDesign() {
  const rows: [string, string, string, string][] = [
    ["A → B", "0.649", "0.550", "not guaranteed"],
    ["A → C", "0.161", "1.287", "safe"],
    ["C → B", "0.163", "0.550", "safe"],
  ];
  return (
    <section className="text-slide design funnel-design">
      <h2>
        <span className="num">3.1</span>How the funnels are found
      </h2>
      <div className="cols">
        <ol>
          <li>
            <p>
              <strong>Lyapunov function of posture i:</strong> the energy at its fixed pressures, set to zero at the posture.
            </p>
            <TeX block>{String.raw`\tilde V_i = E_i(\theta,\dot\theta) - E_i(\theta_i^*,0), \qquad E_i = \tfrac12 m l^2\dot\theta^2 + \tfrac12 K\theta^2 + m g l\cos\theta - c\,u_i\,\theta`}</TeX>
          </li>
          <li>
            <p>
              <strong>It never increases:</strong> only friction changes it.
            </p>
            <TeX block>{String.raw`\dot{\tilde V}_i = -\,b\,\dot\theta^2 \;\le\; 0`}</TeX>
          </li>
          <li>
            <p>
              <strong>Level:</strong> its value at the nearer edge of the valid range, at rest.
            </p>
            <TeX block>{String.raw`c_i = \min\big(\tilde V_i(+\theta_{\max},0),\; \tilde V_i(-\theta_{\max},0)\big), \qquad \mathcal F_i = \{\,\tilde V_i < c_i\,\}`}</TeX>
          </li>
          <li>
            <p>
              <strong>A switch i → j is safe</strong> if the old posture lies in the new funnel.
            </p>
            <TeX block>{String.raw`\tilde V_j(\theta_i^*,0) < c_j`}</TeX>
          </li>
        </ol>
        <table className="checks">
          <thead>
            <tr>
              <th>switch</th>
              <th>Ṽ of the new posture, at the old one [J]</th>
              <th>level c [J]</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]}>
                {r.map((cell, k) => (
                  <td key={k}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="takeaway">
        A state inside the funnel can never reach the edge of the valid range. The funnel is a guaranteed estimate, not the true basin of attraction, and it
        depends on the model.
      </p>
    </section>
  );
}

/** Backup: can the arm do motions other than its natural ones? An idea after the talk, not computed. */
export function CustomMotions() {
  return (
    <section className="text-slide design custom-motions">
      <p className="kicker">Idea after the talk · simulated on the next slide</p>
      <h2>
        <span className="num">2.2</span>Can the arm do custom motions?
      </h2>
      <ol>
        <li>
          <p>
            <strong>Inside the natural family, almost for free.</strong> Three settings choose the motion, and the controller only replaces friction:
          </p>
          <ul>
            <li>pressure sum → stiffness → how fast it swings</li>
            <li>pressure difference at rest → where the swing is centred</li>
            <li>target energy → how large the swing is</li>
          </ul>
        </li>
        <li>
          <p>
            <strong>Any other closed orbit, at a price.</strong> Replace the energy by a function H whose level line is the orbit I want, and repeat the
            Lyapunov design:
          </p>
          <TeX block>{String.raw`H = \tfrac12 a\,\dot\theta^2 + W(\theta), \qquad \tilde V = \tfrac12\,(\bar h - H)^2`}</TeX>
          <TeX block>{String.raw`c\,u = \underbrace{K\theta - m g l\sin\theta + b\,\dot\theta - \tfrac{m l^2}{a}\,W'(\theta)}_{\text{replaces the arm's own potential by } W} \;+\; \underbrace{\gamma\,(\bar h - H)\,\dot\theta}_{\text{sets the level}} \quad\Longrightarrow\quad \dot{\tilde V} = -\tfrac{a\gamma}{m l^2}\,(\bar h - H)^2\,\dot\theta^2 \le 0`}</TeX>
        </li>
      </ol>
      <p className="takeaway">
        The first term never switches off, even on the target orbit, and it needs an exact model. Natural motions are the ones that cost nothing to keep. A
        function of the energy alone gives nothing new: it has the same level lines. An orbit fixes the path, not the timing.
      </p>
      <p className="analogy">
        <strong>A loose analogy:</strong> <TeX>{String.raw`\tilde V`}</TeX> is a squared error, and the arm itself runs a descent on it. In the coordinate H the
        closed loop reads <TeX>{String.raw`\dot H = -\tfrac{a\gamma}{m l^2}\,\dot\theta^2\;\partial\tilde V/\partial H`}</TeX>: gradient descent with a step
        size set by the speed. It is not an optimiser over the whole state. Only the level is driven; where on the orbit the arm is stays free, and nothing
        happens while it stands still.
      </p>
    </section>
  );
}

/** Last slide: the four papers the part on natural motion builds on. */
export function References() {
  const papers = [
    {
      tag: "Natural motions",
      who: "Albu-Schäffer, Della Santina (2020)",
      title: "A review on nonlinear modes in conservative mechanical systems",
      where: "Annual Reviews in Control 50, 49–71",
      take: "What a natural motion of a nonlinear robot is: an eigenmanifold.",
    },
    {
      tag: "Swing",
      who: "Della Santina, Albu-Schäffer (2021)",
      title: "Exciting efficient oscillations in nonlinear mechanical systems through eigenmanifold stabilization",
      where: "IEEE Control Systems Letters 5(6), 1916–1921",
      take: "A controller that pulls onto the eigenmanifold and sets the energy.",
    },
    {
      tag: "Switch",
      who: "Burridge, Rizzi, Koditschek (1999)",
      title: "Sequential composition of dynamically dexterous robot behaviors",
      where: "Int. Journal of Robotics Research 18(6), 534–555",
      take: "The origin of funnels: each controller ends inside the funnel of the next.",
    },
    {
      tag: "Switch",
      who: "Majumdar, Tedrake (2017)",
      title: "Funnel libraries for real-time robust feedback motion planning",
      where: "Int. Journal of Robotics Research 36(8), 947–982",
      take: "Funnels that are computed, hold under disturbances and are chained at run time.",
    },
  ];
  return (
    <section className="text-slide papers">
      <h2>Sources</h2>
      <ul>
        {papers.map((p) => (
          <li key={p.title}>
            <span className="tag">{p.tag}</span>
            <span>
              <strong>{p.title}</strong>
              <span className="where">
                {p.who} · {p.where}
              </span>
              <span className="take">{p.take}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="repo">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8.5 6.5 3 12l5.5 5.5M15.5 6.5 21 12l-5.5 5.5M13.5 4l-3 16" />
        </svg>
        Code and slides: <a href="https://github.com/max98physics/NaturalMotion">github.com/max98physics/NaturalMotion</a> (implemented by Claude)
      </p>
    </section>
  );
}

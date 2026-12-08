import "@fontsource/saira/200.css";
import "@fontsource/saira/300.css";
import lens from "./assets/lens.jpg";
import squareRing from "./assets/square-ring.jpg";
import logoLight from "./assets/tenea-logo-light.png";
import logo from "./assets/tenea-logo.png";
import testRig from "./assets/test-rig.jpg";
import twoSpots from "./assets/two-spots.jpg";

/*
 * The four slides on TeneaX and Lighthouse Studio. Each one is a drawing on a
 * fixed 1920 x 1080 canvas; coordinates are slide pixels.
 *
 * The colors written here are the ones of the black theme. styles.css maps them
 * to the --tx-* tokens, so the white theme gets its own values. Shapes that show
 * light on a screen (target, pattern tiles) carry the class "keep" and stay as written.
 * Shared shapes that are drawn through <use> need the class "tx" to be mapped.
 */

/** Shapes shared by the slides below (logo, arrow head, LED, color discs). Render once per page. */
export function TeneaxDefs() {
  return (
    <svg className="teneax-defs" width="0" height="0" style={{ position: "absolute" }} aria-hidden>
      <defs>
        <symbol id="tenea" viewBox="0 0 1097 496">
          <image className="logo-dark" href={logo} width="1097" height="496"/>
          <image className="logo-light" href={logoLight} width="1097" height="496"/>
        </symbol>
        <marker id="ah" viewBox="0 0 12 12" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" refX="6" refY="6" orient="auto">
          <path className="tx" d="M0,0 L12,6 L0,12 Z" fill="#8a8a92"/>
        </marker>
        <radialGradient id="spot">
          <stop offset="0" stopColor="#fff"/><stop offset=".62" stopColor="#fff" stopOpacity=".96"/><stop offset="1" stopColor="#fff" stopOpacity="0"/>
        </radialGradient>
        <linearGradient id="rainbow" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#ff3d3d"/><stop offset=".28" stopColor="#ffea29"/><stop offset=".5" stopColor="#2bee5c"/>
          <stop offset=".74" stopColor="#33aaff"/><stop offset="1" stopColor="#ad5cff"/>
        </linearGradient>
        {/* LED with lens, drawn around the point (0,0) = centre of the LED */}
        <g id="led">
          <rect className="tx" x="-12" y="-12" width="6" height="24" rx="1" fill="#f5f5f6"/>
          <path className="tx" d="M-6,-10 A10,10 0 0 1 -6,10 Z" fill="#f5f5f6" fillOpacity=".15" stroke="#f5f5f6" strokeWidth="1.5"/>
        </g>
        <path id="lensS" d="M18,-18 L18,18 C34,6 34,-6 18,-18 Z"/>
        {/* three overlapping colour discs, around (0,0) */}
        <clipPath id="cR"><circle cx="0" cy="-19" r="40"/></clipPath>
        <clipPath id="cG"><circle cx="-22" cy="19" r="40"/></clipPath>
        <g id="rgb">
          <circle cx="0" cy="-19" r="40" fill="#ff3d3d"/>
          <circle cx="-22" cy="19" r="40" fill="#2bee5c"/>
          <circle cx="22" cy="19" r="40" fill="#33aaff"/>
          <circle cx="-22" cy="19" r="40" fill="#ffea29" clipPath="url(#cR)"/>
          <circle cx="22" cy="19" r="40" fill="#f04dff" clipPath="url(#cR)"/>
          <circle cx="22" cy="19" r="40" fill="#29e6ff" clipPath="url(#cG)"/>
          <g clipPath="url(#cR)"><circle cx="22" cy="19" r="40" fill="#f5f5f6" clipPath="url(#cG)"/></g>
        </g>
      </defs>
    </svg>
  );
}

/** TeneaX: the goal */
export function TeneaxGoal() {
  return (
    <svg className="teneax" viewBox="0 0 1920 1080" role="img" aria-label="TeneaX: an LED, a lens found by the engine, and the chosen light pattern on a target">
      <use href="#tenea" x="128" y="128" width="232" height="105"/>
      <text x="128" y="297" fontSize="44" fill="#f5f5f6">The goal: you specify the light you want, and the</text>
      <text x="128" y="354" fontSize="44" fill="#f5f5f6">engine solves for the lens.</text>

      {/* target */}
      <path className="keep" d="M1694,511 L1758,479 L1758,791 L1694,823 Z" fill="#121216" stroke="#8a8a92" strokeWidth="2"/>
      <ellipse cx="1728" cy="569" rx="36" ry="57" fill="url(#spot)"/>
      <ellipse cx="1728" cy="740" rx="36" ry="57" fill="url(#spot)"/>
      {/* rays */}
      <g className="accent" fill="none" stroke="#33aaff" strokeWidth="2">
        <polyline points="184,651 918,519 990,519 1712,548"/>
        <polyline points="184,651 918,557 1009,557 1712,560"/>
        <polyline points="184,651 918,595 1004,595 1712,572"/>
        <polyline points="184,651 918,633 973,633 1712,584"/>
        <polyline points="184,651 918,669 973,669 1712,718"/>
        <polyline points="184,651 918,707 1004,707 1712,730"/>
        <polyline points="184,651 918,745 1009,745 1712,742"/>
        <polyline points="184,651 918,783 990,783 1712,754"/>
      </g>
      {/* lens */}
      <path className="accent" d="M918,491 L918,811 C973,811 1010,776 1010,731 C1010,689 968,683 968,651 C968,619 1010,613 1010,571 C1010,526 973,491 918,491 Z"
            fill="#33aaff" fillOpacity=".16" stroke="#33aaff" strokeWidth="3"/>
      {/* LED */}
      <rect x="132" y="611" width="18" height="80" rx="3" fill="#f5f5f6"/>
      <path d="M150,617 A34,34 0 0 1 150,685 Z" fill="#f5f5f6" fillOpacity=".15" stroke="#f5f5f6" strokeWidth="3"/>

      <text x="128" y="913" fontSize="32" fill="#f5f5f6">LED</text>
      <text x="128" y="944" fontSize="24" fill="#a6a6ae">given</text>
      <text x="960" y="913" fontSize="32" fill="#f5f5f6" textAnchor="middle">Lens</text>
      <text x="960" y="944" fontSize="24" fill="#a6a6ae" textAnchor="middle">TeneaX finds it</text>
      <text x="1792" y="913" fontSize="32" fill="#f5f5f6" textAnchor="end">Target</text>
      <text x="1792" y="944" fontSize="24" fill="#a6a6ae" textAnchor="end">you choose it</text>
    </svg>
  );
}

/** Lighthouse Studio */
export function LighthouseStudio() {
  return (
    <svg className="teneax" viewBox="0 0 1920 1080" role="img" aria-label="Lighthouse Studio: flow chart of an engineering company run by agents, with TeneaX as the inverse design service">
      <text x="128" y="159" fontSize="32" fill="#a6a6ae">A prototype for automation in engineering</text>
      <text x="128" y="263" fontSize="96" fill="#f5f5f6" style={{ fontWeight: 200 }} textLength="1125" lengthAdjust="spacing">LIGHTHOUSE STUDIO</text>
      <rect x="128" y="299" width="569" height="3" fill="url(#rainbow)"/>
      <text x="128" y="351" fontSize="32" fill="#f5f5f6">A fictional lighting engineering company run entirely by agents.</text>

      {/* legend */}
      <rect x="1545" y="269" width="28" height="16" rx="3" fill="#190f24" stroke="#ad5cff" strokeWidth="2"/>
      <rect x="1545" y="303" width="28" height="17" rx="3" fill="#1e1c0a" stroke="#ffea29" strokeWidth="2"/>
      <rect x="1544.5" y="337.5" width="29" height="16" rx="8" fill="#0e0e10" stroke="#8a8a92" strokeWidth="1"/>
      <g fontSize="24" fill="#a6a6ae">
        <text x="1588" y="285">Done by the agent</text>
        <text x="1588" y="319">Done by a human</text>
        <text x="1588" y="353">Service</text>
      </g>

      {/* boxes: 284 x 100 */}
      <g strokeWidth="2">
        <g fill="#1e1c0a" stroke="#ffea29">
          <rect x="129" y="415" width="282" height="98" rx="3"/>
          <rect x="1509" y="571" width="282" height="98" rx="3"/>
          <rect x="819" y="727" width="282" height="98" rx="3"/>
          <rect x="129" y="727" width="282" height="98" rx="3"/>
          <path d="M617,726 L761,778 L617,830 L473,778 Z"/>
        </g>
        <g fill="#190f24" stroke="#ad5cff">
          <rect x="129" y="571" width="282" height="98" rx="3"/>
          <rect x="474" y="571" width="282" height="98" rx="3"/>
          <rect x="819" y="415" width="282" height="98" rx="3"/>
          <rect x="1164" y="415" width="282" height="98" rx="3"/>
        </g>
        <g fill="#0e0e10" stroke="#8a8a92" strokeWidth="1">
          <rect x="818.5" y="570.5" width="283" height="99" rx="49.5"/>
          <rect x="1163.5" y="570.5" width="283" height="99" rx="49.5"/>
        </g>
      </g>

      {/* arrows */}
      <g fill="none" stroke="#8a8a92" strokeWidth="3" markerEnd="url(#ah)">
        <path d="M270,514 V564"/>
        <path d="M412,620 H467"/>
        <path d="M615,570 V464 H812"/>
        <path d="M1102,464 H1157"/>
        <path d="M960,514 V564"/>
        <path d="M1305,514 V564"/>
        <path d="M1447,464 H1650 V564"/>
        <path d="M1650,670 V776 H1108"/>
        <path d="M818,776 H763"/>
        <path d="M615,726 V676"/>
        <path d="M473,776 H418"/>
      </g>

      <g fontSize="32" fill="#f5f5f6">
        <text x="145" y="458">Job</text>
        <text x="145" y="614">Requirements</text>
        <text x="490" y="614">Agent</text>
        <text x="835" y="458">Optical system</text>
        <text x="1180" y="458">3D print files</text>
        <text x="1200" y="615">CAD</text>
        <text x="1525" y="614">Human</text>
        <text x="835" y="770">Prototype</text>
        <text x="617" y="787" textAnchor="middle">Defects?</text>
        <text x="145" y="770">Release</text>
      </g>
      <g fontSize="24" fill="#a6a6ae">
        <text x="145" y="489">a request comes in</text>
        <text x="145" y="645">in a suitable format</text>
        <text x="490" y="645">calls the services</text>
        <text x="835" y="489">built and computed</text>
        <text x="1180" y="489">for the prototype</text>
        <text x="855" y="652">inverse design</text>
        <text x="1200" y="646">geometry</text>
        <text x="1525" y="645">is notified</text>
        <text x="835" y="801">is checked</text>
        <text x="145" y="801">design approved</text>
        <text x="976" y="549">MCP</text>
        <text x="1321" y="549">MCP</text>
        <text x="631" y="705">yes</text>
        <text x="428" y="757">no</text>
      </g>
      <use href="#tenea" x="855" y="580.5" width="106" height="48"/>

      <text x="128" y="930" fontSize="44" fill="#f5f5f6">TeneaX is the core.</text>
      <text x="577" y="906" fontSize="26" fill="#a6a6ae">Full automation of an engineering problem needs inverse design methods, whatever the industry.</text>
      <text x="577" y="943" fontSize="26" fill="#a6a6ae">That is the bottleneck. The rest, AI can already do quite well. It just has to be calibrated.</text>
    </svg>
  );
}

/** Current progress */
export function TeneaxProgress() {
  return (
    <svg className="teneax" viewBox="0 0 1920 1080" role="img" aria-label="Photos of a prototype lens, the test rig and two light patterns on a wall">
      <defs><clipPath id="ph"><rect width="360" height="600" rx="4"/></clipPath></defs>
      <text x="128" y="214" fontSize="96" fill="#f5f5f6" style={{ fontWeight: 200 }}>Current progress</text>
      <text x="128" y="264" fontSize="32" fill="#f5f5f6">Prototype lenses, and the light they throw on a wall.</text>

      <g transform="translate(128,320)"><image href={lens} width="360" height="600" preserveAspectRatio="xMidYMid slice" clipPath="url(#ph)"/><rect width="360" height="600" rx="4" fill="none" stroke="#2c2c32"/></g>
      <g transform="translate(563,320)"><image href={testRig} width="360" height="600" preserveAspectRatio="xMidYMid slice" clipPath="url(#ph)"/><rect width="360" height="600" rx="4" fill="none" stroke="#2c2c32"/></g>
      <g transform="translate(997,320)"><image href={twoSpots} width="360" height="600" preserveAspectRatio="xMidYMid slice" clipPath="url(#ph)"/><rect width="360" height="600" rx="4" fill="none" stroke="#2c2c32"/></g>
      <g transform="translate(1432,320)"><image href={squareRing} width="360" height="600" preserveAspectRatio="xMidYMid slice" clipPath="url(#ph)"/><rect width="360" height="600" rx="4" fill="none" stroke="#2c2c32"/></g>

      <g fontSize="32" fill="#f5f5f6">
        <text x="128" y="964">Lens</text><text x="563" y="964">Test rig</text><text x="997" y="964">Two spots</text><text x="1432" y="964">A square ring</text>
      </g>
      <g fontSize="24" fill="#a6a6ae">
        <text x="128" y="995">a prototype</text><text x="563" y="995">the lens in its holder</text><text x="997" y="995">from a flashlight</text><text x="1432" y="995">from a flashlight</text>
      </g>
    </svg>
  );
}

/** Future work */
export function TeneaxFuture() {
  return (
    <svg className="teneax" viewBox="0 0 1920 1080" role="img" aria-label="Future work: non-convex patterns split into convex sub-images for several LEDs, and patterns in color with tinted lenses">
      <text x="128" y="214" fontSize="96" fill="#f5f5f6" style={{ fontWeight: 200 }}>Future work</text>
      <text x="128" y="264" fontSize="32" fill="#f5f5f6">Two ideas that use more than one LED.</text>

      {/* row 1: non-convex patterns */}
      <text x="128" y="377" fontSize="32" fill="#f5f5f6">Non-convex patterns</text>
      <text fontSize="26" fill="#a6a6ae">
        <tspan x="128" y="425">They are the problem today. The</tspan>
        <tspan x="128" y="461">plan: an SVD of the target, split by</tspan>
        <tspan x="128" y="499">an algorithm into n convex sub-</tspan>
        <tspan x="128" y="535">images. The hyperparameter n</tspan>
        <tspan x="128" y="572">is the number of LEDs. Together,</tspan>
        <tspan x="128" y="610">n LEDs form the pattern.</tspan>
      </text>
      <g className="keep" fill="#0e0e10" stroke="#3a3a40" strokeWidth="2">
        <rect x="641" y="371" width="178" height="180" rx="6"/>
        <rect x="920" y="406" width="110" height="110" rx="6"/>
        <rect x="1044" y="406" width="110" height="110" rx="6"/>
        <rect x="1168" y="406" width="110" height="110" rx="6"/>
      </g>
      <path className="keep" d="M680,406 H715 V481 H745 V406 H780 V516 H680 Z" fill="#f5f5f6"/>
      <rect className="keep" x="944" y="427" width="22" height="46" fill="#f5f5f6"/>
      <rect className="keep" x="1068" y="473" width="62" height="22" fill="#f5f5f6"/>
      <rect className="keep" x="1232" y="427" width="22" height="46" fill="#f5f5f6"/>
      <g fill="none" stroke="#8a8a92" strokeWidth="3" markerEnd="url(#ah)">
        <path d="M836,461 H900"/><path d="M1294,461 H1346"/>
      </g>
      <text x="846" y="440" fontSize="24" fill="#a6a6ae">SVD</text>
      <text x="1099" y="384" fontSize="24" fill="#a6a6ae" textAnchor="middle">n = 3</text>
      <g fill="#f5f5f6" fillOpacity=".08">
        <path d="M1410,401 L1612,381 V541 Z"/><path d="M1410,461 L1612,381 V541 Z"/><path d="M1410,521 L1612,381 V541 Z"/>
      </g>
      <g>
        <use href="#led" x="1378" y="401"/><use href="#led" x="1378" y="461"/><use href="#led" x="1378" y="521"/>
        <g fill="#f5f5f6" fillOpacity=".12" stroke="#f5f5f6" strokeWidth="2">
          <use href="#lensS" x="1378" y="401"/><use href="#lensS" x="1378" y="461"/><use href="#lensS" x="1378" y="521"/>
        </g>
      </g>
      <rect className="keep" x="1613" y="371" width="178" height="180" rx="6" fill="#0e0e10" stroke="#3a3a40" strokeWidth="2"/>
      <path className="keep" d="M1652,406 H1687 V481 H1717 V406 H1752 V516 H1652 Z" fill="#f5f5f6"/>
      <g fontSize="24" fill="#a6a6ae">
        <text x="640" y="602">target, not convex</text><text x="920" y="602">n convex sub-images</text>
        <text x="1366" y="602">n LEDs with lenses</text><text x="1612" y="602">the pattern</text>
      </g>

      {/* row 2: patterns in color */}
      <text x="128" y="734" fontSize="32" fill="#f5f5f6">Patterns in color</text>
      <text fontSize="26" fill="#a6a6ae">
        <tspan x="128" y="782">Each lens can be tinted, for example</tspan>
        <tspan x="128" y="819">red, green and blue. The goal: the</tspan>
        <tspan x="128" y="856">convex sub-images overlap, and</tspan>
        <tspan x="128" y="893">their colors mix where they intersect.</tspan>
        <tspan x="128" y="930">That gives a wide range of colors.</tspan>
      </text>
      <g className="keep" fill="#0e0e10" stroke="#3a3a40" strokeWidth="2">
        <rect x="641" y="710" width="178" height="180" rx="6"/>
        <rect x="920" y="745" width="110" height="110" rx="6"/>
        <rect x="1044" y="745" width="110" height="110" rx="6"/>
        <rect x="1168" y="745" width="110" height="110" rx="6"/>
        <rect x="1613" y="710" width="178" height="180" rx="6"/>
      </g>
      <use href="#rgb" x="730" y="797"/>
      <use href="#rgb" x="1702" y="797"/>
      <circle cx="975" cy="786.5" r="24.5" fill="#ff3d3d"/>
      <circle cx="1085.5" cy="809.5" r="24.5" fill="#2bee5c"/>
      <circle cx="1236.5" cy="809.5" r="24.5" fill="#33aaff"/>
      <g fill="none" stroke="#8a8a92" strokeWidth="3" markerEnd="url(#ah)">
        <path d="M836,800 H900"/><path d="M1294,800 H1346"/>
      </g>
      <g fillOpacity=".16">
        <path d="M1410,740 L1612,720 V880 Z" fill="#ff3d3d"/><path d="M1410,800 L1612,720 V880 Z" fill="#2bee5c"/><path d="M1410,860 L1612,720 V880 Z" fill="#33aaff"/>
      </g>
      <use href="#led" x="1378" y="740"/><use href="#led" x="1378" y="800"/><use href="#led" x="1378" y="860"/>
      <g strokeWidth="2">
        <use href="#lensS" x="1378" y="740" fill="#ff3d3d" fillOpacity=".35" stroke="#ff3d3d"/>
        <use href="#lensS" x="1378" y="800" fill="#2bee5c" fillOpacity=".35" stroke="#2bee5c"/>
        <use href="#lensS" x="1378" y="860" fill="#33aaff" fillOpacity=".35" stroke="#33aaff"/>
      </g>
      <g fontSize="24" fill="#a6a6ae">
        <text x="640" y="941">target, in color</text><text x="920" y="941">sub-images that overlap</text>
        <text x="1366" y="941">tinted lenses</text><text x="1612" y="941">the pattern</text>
      </g>
    </svg>
  );
}

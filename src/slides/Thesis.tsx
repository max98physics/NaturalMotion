import { TeX } from "../components/ui";
import catalogue from "./assets/thesis/catalogue.webp";
import eddington1 from "./assets/thesis/eddington-1.webp";
import eddington2 from "./assets/thesis/eddington-2.webp";
import eddington3 from "./assets/thesis/eddington-3.webp";
import labbe from "./assets/thesis/labbe.png";
import posteriorSigma from "./assets/thesis/posterior-sigma.webp";
import posterior from "./assets/thesis/posterior.webp";
import thresholds from "./assets/thesis/thresholds.webp";
import tools from "./assets/thesis/tools.webp";

/*
 * Five slides on the master thesis. Figures and wording are taken from the
 * thesis talk; the plots keep their white background in both themes.
 */

function Fig({ src, alt, children }: { src: string; alt: string; children?: React.ReactNode }) {
  return (
    <figure className="fig">
      <img src={src} alt={alt} />
      {children && <figcaption className="caption">{children}</figcaption>}
    </figure>
  );
}

/** 1: the question and the three tools */
export function ThesisQuestion() {
  return (
    <section className="text-slide">
      <p className="kicker">Master thesis</p>
      <h2>Universe breaker galaxies</h2>
      <div className="cols">
        <div>
          <ul>
            <li>
              JWST data show galaxy candidates at redshift 6.5 to 9, several with stellar masses above 10<sup>10</sup> M<sub>⊙</sub>{" "}
              (Labbé et al. 2023).
            </li>
            <li>So early, galaxies this massive are not expected. They were called “universe breakers”.</li>
            <li>
              The question: how much of this is the <strong>Eddington bias</strong>, an effect of measurement scatter on a steeply
              falling distribution?
            </li>
          </ul>
          <Fig src={tools} alt="Three tools: simulation, numerical solution, Bayesian inference">
            Three tools: a simulation of the survey, a numerical prediction of the counts, and Bayesian inference on the parameters.
          </Fig>
        </div>
        <Fig src={labbe} alt="Stellar mass over redshift; the candidates lie near and above ten to the ten solar masses at redshift 7 to 9">
          The candidates (red) against other galaxies (grey). Dashed: 10<sup>10</sup> M<sub>⊙</sub>. Figure from Labbé et al. 2023.
        </Fig>
      </div>
    </section>
  );
}

/** 2: what the Eddington bias is */
export function ThesisEddington() {
  return (
    <section className="text-slide">
      <p className="kicker">Master thesis</p>
      <h2>What is the Eddington bias?</h2>
      <div className="cols three">
        <Fig src={eddington1} alt="Objects sorted into three mass bins; the number N falls with mass">
          True masses, sorted into bins. The number N falls with mass.
        </Fig>
        <Fig src={eddington2} alt="Arrows move objects between neighbouring bins">
          Every measurement scatters. More objects move up than down, because the lower bins hold more.
        </Fig>
        <Fig src={eddington3} alt="After the scatter the high mass bins contain objects from lower bins">
          Observed masses: the high bins now contain objects from below.
        </Fig>
      </div>
      <p className="takeaway">
        Two effects: more massive objects than expected, and the true mean mass of a bin is lower than the observed one.
      </p>
    </section>
  );
}

/** 3: the simulation */
export function ThesisSimulation() {
  return (
    <section className="text-slide">
      <p className="kicker">Master thesis · Simulation</p>
      <h2>Can we observe galaxies above the Labbé threshold?</h2>
      <div className="cols">
        <div>
          <ol>
            <li>Halo mass function: the number of dark matter halos per mass and redshift.</li>
            <li>Draw a catalogue of halos from it.</li>
            <li>
              Convert to stellar mass with the baryon fraction <TeX>{String.raw`f_b`}</TeX> and the star forming efficiency{" "}
              <TeX>{String.raw`\epsilon`}</TeX>.
            </li>
            <li>Simulate the measurement: intrinsic and observational scatter.</li>
          </ol>
          <TeX block>{String.raw`\ln M_{*,\mathrm{obs}} = \ln(\epsilon f_b M) + X_\mathrm{intr} + X_\mathrm{extr}`}</TeX>
          <TeX block>{String.raw`X_\mathrm{intr} \sim \mathcal N(0,\,0.2),\qquad X_\mathrm{extr} \sim \mathcal N\bigl(0,\,\sigma(z)\bigr)`}</TeX>
        </div>
        <Fig src={catalogue} alt="Simulated catalogue of observed stellar masses over redshift with the Labbé line at ten to the ten solar masses">
          Simulated catalogue of observed stellar masses. Red: the Labbé line. Stars: the candidates. Some simulated objects lie above
          the line.
        </Fig>
      </div>
    </section>
  );
}

/** 4: the numerical prediction and the corrected threshold */
export function ThesisThreshold() {
  return (
    <section className="text-slide">
      <p className="kicker">Master thesis · Numerical prediction</p>
      <h2>Do the breaker galaxies really surpass the breaker line?</h2>
      <div className="cols wide-fig">
        <ul>
          <li>Integrate the halo mass function over each cell in mass and redshift, with and without scatter.</li>
          <li>Threshold: the mass above which, with a chosen confidence, no object is expected.</li>
          <li>
            With the Eddington bias the threshold lies higher (green) and depends on redshift. Most of the candidates are then no longer
            above it.
          </li>
        </ul>
        <Fig src={thresholds} alt="Stellar mass over redshift: simulated catalogue, the six candidates, and three thresholds">
          Black: the candidates. Purple: the constant threshold of Labbé et al. Red and green: thresholds without and with the
          Eddington bias.
        </Fig>
      </div>
    </section>
  );
}

/** 5: Bayesian inference and the conclusion */
export function ThesisInference() {
  return (
    <section className="text-slide">
      <p className="kicker">Master thesis · Bayesian inference</p>
      <h2>From which universe do these galaxies come?</h2>
      <div className="cols wide-fig">
        <div>
          <ul>
            <li>
              Likelihood <TeX>{String.raw`L(\text{data} \mid \epsilon, \Omega_m)`}</TeX>: observed counts per cell against the predicted
              counts.
            </li>
            <li>
              Result: a probability distribution over the star forming efficiency <TeX>{String.raw`\epsilon`}</TeX> and the matter density{" "}
              <TeX>{String.raw`\Omega_m`}</TeX>.
            </li>
          </ul>
          <p className="takeaway">
            The Eddington bias is too large to neglect. With it, such observations are realistic within current models of the Universe.
          </p>
        </div>
        <div className="pair">
          <Fig src={posterior} alt="Probability distribution over Omega m and epsilon">
            Probability distribution over Ω<sub>m</sub> and ε.
          </Fig>
          <Fig src={posteriorSigma} alt="The same distribution in units of sigma">
            The same distribution in units of σ.
          </Fig>
        </div>
      </div>
    </section>
  );
}

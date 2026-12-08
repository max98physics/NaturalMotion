import { Placeholder } from "../components/ui";

/*
 * First part of the talk. Both slides still need their content;
 * the notes list what to cover and are only shown in development.
 */

export function Background() {
  return (
    <section className="text-slide">
      <h2>My background</h2>
      <Placeholder
        points={[
          "Name, where you are now, what you are applying for",
          "Studies: where, which degrees, which focus (physics, computational physics)",
          "What you built along the way: simulation, programming, the incubator project",
          "One sentence that leads to the master thesis",
        ]}
      />
    </section>
  );
}

export function MasterThesis() {
  return (
    <section className="text-slide">
      <h2>Master thesis</h2>
      <Placeholder
        points={[
          "The question: what you wanted to learn from the JWST data",
          "The method: the Bayesian model, what is inferred, how the bias enters",
          "One figure with the main result",
          "What carries over to robot learning: inverse problems, uncertainty",
        ]}
      />
    </section>
  );
}

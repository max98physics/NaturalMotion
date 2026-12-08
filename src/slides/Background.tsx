import { Placeholder } from "../components/ui";

/*
 * Opening slide of the talk. It still needs its content; the note lists
 * what to cover and is only shown in development.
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

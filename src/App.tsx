import { useState } from "react";
import { Deck, Slide } from "./deck/Deck";
import type { Pressures } from "./physics/arm";
import { EnergyPumping } from "./sections/EnergyPumping";
import { EquilibriumMap } from "./sections/EquilibriumMap";
import { Funnels } from "./sections/Funnels";
import { Hero } from "./sections/Hero";
import { Model } from "./sections/Model";
import { Modes } from "./sections/Modes";
import { Outlook } from "./sections/Outlook";
import { Standing } from "./sections/Standing";
import { LighthouseStudio, TeneaxDefs, TeneaxFuture, TeneaxGoal, TeneaxProgress } from "./slides/Teneax";

/**
 * The talk, one <Slide> per page. Change the order here.
 * A slide marked `hidden` stays in the deck but is skipped and not printed;
 * it can still be opened from the overview (key O).
 */
export function App() {
  // shared by the model, stability and map slides
  const [pressures, setPressures] = useState<Pressures>({ p1: 3, p2: 2 });
  return (
    <>
      <TeneaxDefs />
      <Deck>
        <Slide title="Natural Motion">
          <Hero />
        </Slide>

        <Slide title="TeneaX: the goal" bare>
          <TeneaxGoal />
        </Slide>
        <Slide title="Lighthouse Studio" bare>
          <LighthouseStudio />
        </Slide>
        <Slide title="TeneaX: current progress" bare>
          <TeneaxProgress />
        </Slide>
        <Slide title="TeneaX: future work" bare>
          <TeneaxFuture />
        </Slide>

        <Slide title="Model">
          <Model pressures={pressures} setPressures={setPressures} />
        </Slide>
        <Slide title="Stability">
          <Standing pressures={pressures} setPressures={setPressures} />
        </Slide>
        <Slide title="Equilibrium map">
          <EquilibriumMap pressures={pressures} setPressures={setPressures} />
        </Slide>
        <Slide title="Energy control">
          <EnergyPumping />
        </Slide>
        <Slide title="Funnels">
          <Funnels />
        </Slide>

        {/* the double arm: not part of the talk */}
        <Slide title="Nonlinear normal modes" hidden>
          <Modes />
        </Slide>
        <Slide title="Outlook" hidden>
          <Outlook />
        </Slide>
      </Deck>
    </>
  );
}

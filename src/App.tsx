import { useState } from "react";
import { Deck, Slide } from "./deck/Deck";
import type { Pressures } from "./physics/arm";
import { CustomMotion } from "./sections/CustomMotion";
import { EnergyPumping } from "./sections/EnergyPumping";
import { EquilibriumMap } from "./sections/EquilibriumMap";
import { Funnels } from "./sections/Funnels";
import { Hero } from "./sections/Hero";
import { Model } from "./sections/Model";
import { Modes } from "./sections/Modes";
import { Outlook } from "./sections/Outlook";
import { Standing } from "./sections/Standing";
import { Background, Path } from "./slides/Background";
import { CustomMotions, FunnelDesign, LyapunovDesign, ManyJoints, OpenQuestions, References, SwitchManifolds, ThreeSkills } from "./slides/Concept";
import { LighthouseStudio, TeneaxDefs, TeneaxFuture, TeneaxGoal, TeneaxProgress } from "./slides/Teneax";
import { ThesisEddington, ThesisInference, ThesisQuestion, ThesisSimulation, ThesisThreshold } from "./slides/Thesis";

// the three parts of the talk; they form the header on every slide
const BACKGROUND = "My background";
const TENEAX = "TeneaX";
const MOTION = "Natural Motion";
const BACKUP = "Backup";

// Ready-made PDFs of the deck in public/, one per theme. They are snapshots:
// export them again after the slides change.
const PDF = {
  light: `${import.meta.env.BASE_URL}talk-white.pdf`,
  dark: `${import.meta.env.BASE_URL}talk-black.pdf`,
};

/**
 * The talk, one <Slide> per page. Change the order here.
 * A slide marked `hidden` stays in the deck but is skipped and not printed;
 * it can still be opened from the overview (key O).
 */
export function App() {
  // shared by the arm, hold and map slides
  const [pressures, setPressures] = useState<Pressures>({ p1: 3, p2: 2 });
  return (
    <>
      <TeneaxDefs />
      <Deck pdf={PDF}>
        <Slide title="Maximilian Keim" section={BACKGROUND}>
          <Background />
        </Slide>
        <Slide title="My background" section={BACKGROUND}>
          <Path />
        </Slide>
        <Slide title="Thesis: the question" section={BACKGROUND}>
          <ThesisQuestion />
        </Slide>
        <Slide title="Thesis: thresholds" section={BACKGROUND}>
          <ThesisThreshold />
        </Slide>
        <Slide title="Thesis: inference" section={BACKGROUND}>
          <ThesisInference />
        </Slide>

        <Slide title="TeneaX: the goal" section={TENEAX} bare>
          <TeneaxGoal />
        </Slide>
        <Slide title="Lighthouse Studio" section={TENEAX} bare hidden>
          <LighthouseStudio />
        </Slide>
        <Slide title="TeneaX: current progress" section={TENEAX} bare>
          <TeneaxProgress />
        </Slide>
        <Slide title="TeneaX: future work" section={TENEAX} bare>
          <TeneaxFuture />
        </Slide>

        <Slide title="Natural Motion" section={MOTION} noDate>
          <Hero />
        </Slide>
        <Slide title="What do we need to be able to do?" section={MOTION}>
          <ThreeSkills />
        </Slide>
        <Slide title="The arm" section={MOTION}>
          <Model pressures={pressures} setPressures={setPressures} />
        </Slide>
        <Slide title="1 Hold" section={MOTION}>
          <Standing pressures={pressures} setPressures={setPressures} />
        </Slide>
        <Slide title="2 Swing" section={MOTION}>
          <EnergyPumping />
        </Slide>
        <Slide title="3 Switch" section={MOTION}>
          <Funnels />
        </Slide>
        <Slide title="More joints" section={MOTION}>
          <ManyJoints />
        </Slide>
        <Slide title="My main research questions" section={MOTION}>
          <SwitchManifolds />
        </Slide>
        <Slide title="Open questions" section={MOTION}>
          <OpenQuestions />
        </Slide>
        <Slide title="Sources" section={MOTION}>
          <References />
        </Slide>

        {/* backup: after the last slide of the talk, for questions */}
        <Slide title="Backup: Lyapunov design" section={BACKUP}>
          <LyapunovDesign />
        </Slide>
        <Slide title="Backup: funnels" section={BACKUP}>
          <FunnelDesign />
        </Slide>
        <Slide title="Backup: custom motions" section={BACKUP}>
          <CustomMotions />
        </Slide>
        <Slide title="Backup: custom motions, example" section={BACKUP}>
          <CustomMotion />
        </Slide>
        <Slide title="Backup: Eddington bias" section={BACKUP}>
          <ThesisEddington />
        </Slide>
        <Slide title="Backup: simulation" section={BACKUP}>
          <ThesisSimulation />
        </Slide>

        {/* not part of the talk: the pressure map and the double arm */}
        <Slide title="Equilibrium map" section={MOTION} hidden>
          <EquilibriumMap pressures={pressures} setPressures={setPressures} />
        </Slide>
        <Slide title="Nonlinear normal modes" section={MOTION} hidden>
          <Modes />
        </Slide>
        <Slide title="Outlook" section={MOTION} hidden>
          <Outlook />
        </Slide>
      </Deck>
    </>
  );
}

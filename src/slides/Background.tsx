/** Opening slide of the talk: who is speaking, in five lines. */
export function Background() {
  return (
    <section className="text-slide intro">
      <p className="kicker">Maximilian Keim</p>
      <h2>My background</h2>
      <ul>
        <li>
          <span>Training</span>
          <span>Physicist, based in Innsbruck</span>
        </li>
        <li>
          <span>Master</span>
          <span>Focus on computational physics</span>
        </li>
        <li>
          <span>Thesis</span>
          <span>Bayesian inference on galaxy candidates from JWST</span>
        </li>
        <li>
          <span>Now</span>
          <span>TeneaX: a differentiable engine for the inverse design of lenses</span>
        </li>
        <li>
          <span>Next</span>
          <span>Robot learning: natural motion of muscle-driven arms</span>
        </li>
      </ul>
    </section>
  );
}

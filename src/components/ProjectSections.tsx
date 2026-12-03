import type { ReactNode } from 'react';

export function DesignProcess() {
  return (
    <section className="frame project-section" id="design-process" tabIndex={-1} aria-labelledby="design-process-title">
      <h2 id="design-process-title">Design Process</h2>
      <p>The Apple Stocks example raised a question about orientation. Once a listener hears a change, how do they tell where it happened or what a pitch means? We designed the spoken introduction around the axes, starting value, and reference notes. We then prototyped three ways of presenting that context before playback.</p>
    </section>
  );
}

export function ParallelPrototyping() {
  return (
    <section className="frame project-section" id="parallel-prototyping" tabIndex={-1} aria-labelledby="parallel-prototyping-title">
      <h2 id="parallel-prototyping-title">Parallel Prototyping</h2>
      <p>Which method of communicating graph context through audio helps users answer graph interpretation questions most accurately?</p>
      <p>All three approaches use the same pitch and timing rules. They vary how the introduction communicates context. In the working app, each prototype gets a fresh question set at the same difficulty.</p>
      <dl className="project-grid">
        <div>
          <dt>A. Full sentences</dt>
          <dd>Explains the axes, reference values, pitch step, and duration in full sentences.</dd>
        </div>
        <div>
          <dt>B. Short labels</dt>
          <dd>Uses short labels to identify the same kinds of information.</dd>
        </div>
        <div>
          <dt>C. Numbers and notes only</dt>
          <dd>Names the graph and axes, then presents numbers and reference notes.</dd>
        </div>
      </dl>
    </section>
  );
}

export function FinalSystem({ children }: { children: ReactNode }) {
  return (
    <section id="final-system" tabIndex={-1} aria-labelledby="final-system-title">
      <div className="frame project-section">
        <h2 id="final-system-title">Final System</h2>
        <dl className="project-grid">
          <div>
            <dt>Training</dt>
            <dd>See the graph as it plays and connect pitch changes to the shape of the line.</dd>
          </div>
          <div>
            <dt>Parallel Prototyping</dt>
            <dd>Choose a narration style, listen, and answer before the graph and transcripts are revealed.</dd>
          </div>
          <div>
            <dt>Test</dt>
            <dd>Interpret a graph by listening. The chart appears after you submit an answer.</dd>
          </div>
        </dl>
      </div>
      {children}
    </section>
  );
}

export function DemoAndFindings() {
  return (
    <>
      <section className="frame project-section" id="demo" tabIndex={-1} aria-labelledby="demo-title">
        <h2 id="demo-title">Demo</h2>
        <p>The recorded demo is pending. In the working app, play a sonified graph, answer the interpretation question, and inspect the graph after the reveal.</p>
        <a className="primary-link" href="https://earmark-pi.vercel.app/">Open Earmark</a>
      </section>
      <section className="frame project-section" id="findings" tabIndex={-1} aria-labelledby="findings-title">
        <h2 id="findings-title">Findings</h2>
        <p>In the formative research, sighted novice listeners often heard the direction of change. Judging its size and remembering earlier notes were harder. The blind and low-vision interview highlighted the value of a starting point, reference points, and the ability to revisit part of a graph.</p>
        <p>The Earmark usability findings and final narration selection are pending participant evaluation.</p>
      </section>
    </>
  );
}

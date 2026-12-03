import { useEffect, useRef } from 'react';
import './DesignGoals.css';

export default function DesignGoals() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (location.hash === '#design-goals') section.current?.scrollIntoView();
  }, []);

  return (
    <section ref={section} className="frame design-goals" id="design-goals" aria-labelledby="design-goals-title">
      <h2 id="design-goals-title">Design Goals and Final System</h2>

      <section className="design-goal-row" aria-labelledby="design-goal-magnitude">
        <h3 id="design-goal-magnitude"><span>Design Goal 01</span>Communicate numerical magnitude, not just direction</h3>
        <div className="design-goal-body">
          <div>
            <h4>Our goal</h4>
            <p>Enable users to understand both the direction and numerical magnitude of changes in graphical data through consistent pitch-to-value mappings and clear auditory reference points.</p>
          </div>
          <div>
            <h4>How Earmark addresses this</h4>
            <ul>
              <li>Explicit numerical ranges and units.</li>
              <li>Lowest, highest, and starting reference notes.</li>
              <li>A defined numerical value for each pitch interval.</li>
              <li>Spoken numerical values and graph positions when playback is stopped in Training and Test.</li>
            </ul>
          </div>
          <div>
            <h4>Extent of embodiment: Partially embodied</h4>
            <p>The final system incorporates numerical reference points and consistent pitch-to-value mappings. However, usability testing revealed continued difficulties with numerical interpretation and reference note retention.</p>
          </div>
          <div>
            <h4>Remaining limitations</h4>
            <p>Discrete musical pitches may not adequately distinguish small numerical changes. Users may also struggle to retain reference notes while listening. Further evaluation is needed to determine whether our protocol improves numerical interpretation accuracy.</p>
          </div>
        </div>
      </section>

      <section className="design-goal-row" aria-labelledby="design-goal-memory">
        <h3 id="design-goal-memory"><span>Design Goal 02</span>Reduce reliance on auditory memory and uninterrupted attention</h3>
        <div className="design-goal-body">
          <div>
            <h4>Our goal</h4>
            <p>Enable users to interpret sonified graphs without having to memorize an entire sequence of pitches or maintain uninterrupted attention.</p>
          </div>
          <div>
            <h4>How Earmark addresses this</h4>
            <ul>
              <li>Repeatable graph playback.</li>
              <li>On-demand position and value announcements in Training and Test.</li>
              <li>Exploration of shorter contextual introductions.</li>
              <li>Guided training and feedback to develop familiarity with the listening protocol.</li>
            </ul>
          </div>
          <div>
            <h4>Extent of embodiment: Partially embodied</h4>
            <p>The final system supports repeated playback, position and value announcements, and guided training. However, users still experience challenges with auditory memory and playback speed, and the system does not yet support adjustable playback speeds or segment-based navigation.</p>
          </div>
          <div>
            <h4>Remaining limitations</h4>
            <p>Users may still struggle to retain contextual information and determine their position during playback. Greater control over playback speed, segment-based navigation, and additional auditory landmarks could help address these challenges.</p>
          </div>
        </div>
      </section>

      <section className="design-goal-system" aria-labelledby="final-system-title">
        <h3 id="final-system-title">The final system</h3>
        <p>Earmark is a structured learning and assessment environment for auditory graph comprehension.</p>
        <div className="design-goal-scenarios">
          <figure>
            <figcaption>
              <h4>Training — Learn the protocol</h4>
              <p>Users develop familiarity with the relationship between numerical values, musical pitch, and graphical trends through guided practice and feedback.</p>
            </figcaption>
            <img src="/images/earmark-training.webp" width="1024" height="1030" loading="lazy"
              alt="Earmark Training shows the line graph during the question, with reference values and a stopped-position readout." />
          </figure>
          <figure>
            <figcaption>
              <h4>Test — Apply the protocol</h4>
              <p>Users independently interpret unfamiliar sonified graphs, answer comprehension questions, and receive feedback through the revealed graph and accessible numerical data.</p>
            </figcaption>
            <img src="/images/earmark-test.webp" width="1024" height="1280" loading="lazy"
              alt="Earmark Test after an answer, showing the revealed line graph, answer feedback, and recorded graph data." />
          </figure>
        </div>
        <a className="primary-link" href="https://earmark-pi.vercel.app/">Explore Earmark</a>
      </section>
    </section>
  );
}

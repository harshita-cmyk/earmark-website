import { useEffect, useRef } from 'react';
import './UsabilityFindings.css';

const findings = [
  {
    title: 'Navigation discoverability',
    observation: 'Both participants initially experienced difficulty locating Test mode.',
    nextStep: 'Improve navigation visibility and establish clearer primary and secondary actions.',
  },
  {
    title: 'Auditory information retention',
    observation: 'Participants struggled to remember reference notes and numerical values while listening to the graph.',
    nextStep: 'Refine the spoken introduction to reduce unnecessary verbal information.',
  },
  {
    title: 'Playback position',
    observation: 'One participant struggled to determine their position within the graph and relied on estimating elapsed playback time.',
    nextStep: 'Explore additional auditory landmarks that communicate progression through the graph.',
  },
  {
    title: 'Discoverability of Stop functionality',
    observation: 'Both participants were unaware that stopping playback could communicate the current position and numerical value.',
    nextStep: 'Provide explicit instructions explaining this functionality.',
  },
  {
    title: 'Playback speed',
    observation: 'One participant reported that the sonification was too fast to comfortably interpret.',
    nextStep: 'Explore adjustable playback speeds and segment-based navigation.',
  },
];

export default function UsabilityFindings() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (location.hash === '#usability-findings') section.current?.scrollIntoView();
  }, []);

  return (
    <section ref={section} className="frame usability-findings" id="usability-findings" aria-labelledby="usability-findings-title">
      <header className="usability-findings-opening">
        <h2 id="usability-findings-title">Usability Test Findings and Next Steps</h2>
        <p>Through cognitive walkthroughs, we evaluated how potential users navigated Earmark, interpreted sonified graphs, and discovered the available playback functionality.</p>
      </header>

      <ol className="usability-findings-list">
        {findings.map(({ title, observation, nextStep }) => (
          <li key={title}>
            <h3>{title}</h3>
            <dl className="usability-finding-pair">
              <div>
                <dt>Finding</dt>
                <dd>{observation}</dd>
              </div>
              <div>
                <dt>Next step</dt>
                <dd>{nextStep}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>

      <section className="usability-findings-takeaway" aria-labelledby="usability-takeaway">
        <h3 id="usability-takeaway">Key takeaway</h3>
        <p>Making graphical information audible is only one part of creating an accessible graph interpretation experience. Users must also be able to discover relevant functionality, retain contextual information, and navigate auditory data independently.</p>
      </section>
    </section>
  );
}

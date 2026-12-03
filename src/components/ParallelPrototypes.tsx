import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { PlaybackController } from '../prototype/audio/player';
import { sonify } from '../prototype/audio/sonification';
import { speak } from '../prototype/audio/speech';
import { getGraph } from '../prototype/data/graphs';
import { narrationExamples } from '../prototype/narrationExamples';
import './ParallelPrototypes.css';

const graph = getGraph('stock');
const sequence = sonify(graph);
const prototypes = [
  { letter: 'A', name: 'Full sentences', description: 'Describes the graph’s axes, reference values, pitch intervals, and duration using complete sentences.' },
  { letter: 'B', name: 'Short labels', description: 'Communicates the same contextual information using concise verbal labels accompanied by numerical values and reference notes.' },
  { letter: 'C', name: 'Numbers and notes only', description: 'Introduces the graph and its axes before presenting the remaining information primarily through numerical values and reference notes.' },
] as const;

function ExampleGraph() {
  const points = graph.points.map(({ x, y }) => `${24 + x * 14},${86 - (y - 95) * 3.3}`).join(' ');
  return (
    <svg className="prototype-example-graph" viewBox="0 0 310 112" role="img"
      aria-label="Illustrative share price across 20 trading days. It starts at 102 dollars, peaks at 115 dollars, drops to 95 dollars, then recovers.">
      <path d="M24 12 V86 H290" className="prototype-axis" />
      <polyline points={points} className="prototype-trace" />
      <text x="0" y="23">115</text>
      <text x="6" y="90">95</text>
      <text x="24" y="106">Day 1</text>
      <text x="290" y="106" textAnchor="end">Day 20</text>
    </svg>
  );
}

export default function ParallelPrototypes() {
  const section = useRef<HTMLElement>(null);
  const examples = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [speechUnavailable, setSpeechUnavailable] = useState(false);
  const [controller] = useState(() => new PlaybackController(async (text, signal) => {
    const result = await speak(text, signal);
    if (result === 'failed' && !signal.aborted) setSpeechUnavailable(true);
    return result;
  }));
  const playback = useSyncExternalStore(controller.subscribe, controller.getSnapshot);
  const busy = ['loading', 'speaking', 'playing'].includes(playback.status);

  useEffect(() => {
    // This section is lazy-loaded, so it may mount after the browser handles the fragment.
    if (location.hash === '#parallel-prototypes') section.current?.scrollIntoView();
  }, []);

  useEffect(() => {
    const stop = () => controller.reset();
    const onVisibility = () => { if (document.hidden) stop(); };
    const comparison = examples.current;
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) stop(); });
    if (comparison) observer.observe(comparison);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', stop);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', stop);
      stop();
    };
  }, [controller]);

  const play = (index: number) => {
    if (active === index && busy) {
      controller.reset();
      return;
    }
    setActive(index);
    setSpeechUnavailable(false);
    controller.play(sequence, narrationExamples[index]);
  };

  const letter = active === null ? '' : prototypes[active].letter;
  const status = playback.error || (speechUnavailable ? 'Spoken narration is unavailable. The transcript contains the full introduction.'
    : playback.status === 'loading' ? `Loading prototype ${letter} audio.`
    : playback.status === 'speaking' ? `Playing prototype ${letter} introduction.`
    : playback.status === 'playing' ? 'Playing the shared graph.'
    : playback.status === 'completed' ? `Prototype ${letter} complete.`
    : active !== null ? `Prototype ${letter} stopped.` : '');

  return (
    <section ref={section} className="frame parallel-prototypes" id="parallel-prototypes" aria-labelledby="parallel-prototypes-title">
      <header className="parallel-prototypes-row">
        <h2 id="parallel-prototypes-title">Parallel Prototypes</h2>
        <div>
          <h3>How much context does a listener need?</h3>
          <p>We developed three distinct versions of the spoken graph introduction to investigate how the amount and structure of contextual information influence auditory graph comprehension.</p>
        </div>
      </header>

      <div className="parallel-prototypes-shared" ref={examples}>
        <h3>One graph, three introductions</h3>
        <p>All three examples use the same share-price graph over 20 trading days. It starts at $102, ranges from $95 to $115, and plays for six seconds. One semitone represents $1.</p>
        <p className="prototype-audio-status" role="status">{status}</p>
        <div className="parallel-prototypes-grid">
          {prototypes.map(({ letter: label, name, description }, index) => {
            const items = narrationExamples[index];
            const reference = items.findIndex(item => 'note' in item);
            const referenceValue = items[reference - 1];
            const referenceNote = items[reference];
            const playing = active === index && busy;
            return (
              <article className="parallel-prototype" key={label} aria-labelledby={`prototype-${label}-title`}>
                <h4 id={`prototype-${label}-title`}>{label} — {name}</h4>
                <p>{description}</p>
                <ExampleGraph />
                <p className="prototype-excerpt">
                  {'say' in referenceValue && <>“{referenceValue.say}”</>}
                  {'note' in referenceNote && <span>Reference note {referenceNote.name}</span>}
                </p>
                <button type="button" className="prototype-audio" onClick={() => play(index)}>
                  {playing ? 'Stop' : 'Play'} prototype {label}
                </button>
                <details>
                  <summary>Read prototype {label} transcript</summary>
                  <ol>
                    {items.map((item, itemIndex) => (
                      <li key={itemIndex}>{'say' in item ? item.say : `Reference note: ${item.name}`}</li>
                    ))}
                  </ol>
                </details>
              </article>
            );
          })}
        </div>
      </div>

      <section className="parallel-prototypes-row" aria-labelledby="prototype-exploration">
        <h3 id="prototype-exploration">What were we exploring?</h3>
        <p>The relationship between verbal information density, cognitive load, information retention, and auditory graph comprehension.</p>
      </section>
      <section className="parallel-prototypes-row" aria-labelledby="prototype-assumption">
        <h3 id="prototype-assumption">What assumption were we challenging?</h3>
        <p>Providing more contextual information does not necessarily improve comprehension. Excessive verbal information may increase cognitive load, while insufficient context may make numerical interpretation more difficult.</p>
      </section>
      <section className="parallel-prototypes-row" aria-labelledby="prototype-interactive">
        <h3 id="prototype-interactive">Interactive prototype</h3>
        <div>
          <p>We developed a dedicated Parallel Prototyping interface to compare the three narration styles while maintaining a consistent underlying sonification mechanism.</p>
          <a className="prototype-app-link" href="https://earmark-pi.vercel.app/#parallel-prototyping">Explore the three prototypes</a>
        </div>
      </section>
      <section className="parallel-prototypes-row" aria-labelledby="prototype-evaluation">
        <h3 id="prototype-evaluation">Evaluation and final selection</h3>
        <p>The final selection and its rationale are pending the remaining participant evaluation results.</p>
      </section>
    </section>
  );
}

import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import GradientText from './components/GradientText';
import ResearchStory from './components/ResearchStory';
import { DemoAndFindings, DesignProcess, FinalSystem, ParallelPrototyping } from './components/ProjectSections';
import './styles.css';
import './light-theme.css';

const EarmarkReveal = lazy(() => import('./components/transformation/EarmarkReveal'));
const PrototypeGuide = lazy(() => import('./components/PrototypeGuide'));

const prototype = 'https://earmark-pi.vercel.app/';
const sections = [
  ['research', 'Research'],
  ['design-process', 'Design Process'],
  ['parallel-prototyping', 'Parallel Prototyping'],
  ['final-system', 'Final System'],
  ['demo', 'Demo'],
  ['findings', 'Findings'],
] as const;

function OutboundArrow() {
  return (
    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none">
      <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GraphMotif() {
  const contour = 'M 14 156 C 80 156 99 116 160 116 S 253 146 309 113 S 378 39 442 39 S 527 100 602 100 S 678 76 730 105 S 780 176 831 176 S 912 153 962 113 S 1033 57 1084 57 S 1150 44 1186 14';

  return (
    <svg className="graph-motif" viewBox="0 0 1200 202" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="graph-ink" gradientUnits="userSpaceOnUse" x1="14" x2="1186">
          <stop offset="0" stopColor="var(--brand-chart-blue)" />
          <stop offset=".36" stopColor="var(--brand-chart-violet)" />
          <stop offset=".55" stopColor="var(--brand-chart-pink)" />
          <stop offset=".71" stopColor="var(--brand-chart-cyan)" />
          <stop offset="1" stopColor="var(--brand-chart-green)" />
        </linearGradient>
        <mask id="graph-draw" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="202">
          <path className="graph-reveal" d={contour} pathLength="1" fill="none" stroke="white" strokeWidth="24" />
        </mask>
      </defs>
      <path d="M 14 156 V 201 M 442 39 V 201 M 831 176 V 201 M 1186 14 V 201 M 14 201 H 1186" className="graph-guides" />
      <path d={contour} className="graph-contour" mask="url(#graph-draw)" vectorEffect="non-scaling-stroke" />
      <g className="graph-points">
        <circle cx="14" cy="156" r="5.5" stroke="var(--brand-chart-blue)" />
        <circle cx="442" cy="39" r="5.5" stroke="var(--brand-chart-violet)" />
        <circle cx="831" cy="176" r="5.5" stroke="var(--brand-chart-cyan)" />
        <circle cx="1186" cy="14" r="5.5" stroke="var(--brand-chart-green)" />
      </g>
    </svg>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header frame">
        <a className="brand" href="/" aria-current="page">
          <img src="/images/earmark-logo.webp" alt="Earmark home" width="130" height="36" />
        </a>
        <nav aria-label="Project sections">
          <ul className="section-nav">
            {sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
            <li><a href={prototype}>Open Earmark <OutboundArrow /></a></li>
          </ul>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <div className="frame">
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-layout">
              <div>
                <p className="eyebrow">Earmark / Enabling Novel Data Interactions</p>
                <h1 id="hero-title">
                  What does a graph <span className="headline-phrase"><GradientText colors={['#5925a9', '#9429cf', '#6432c3']}><em>sound</em></GradientText> like?</span>
                </h1>
              </div>
              <div className="hero-intro">
                <p>Blind and low-vision readers need ways to interpret line graphs through audio. Pitch can convey the direction of a trend, but listeners also need context to judge when it changed, by how much, and what the values mean.</p>
                <div className="hero-actions">
                  <a className="primary-link" href={prototype}>
                    Open Earmark <OutboundArrow />
                  </a>
                  <a className="research-link" href="#research">Explore the research</a>
                </div>
              </div>
            </div>
            <GraphMotif />
          </section>
        </div>
        <ResearchStory />
        <DesignProcess />
        <ParallelPrototyping />
        <Suspense fallback={null}><EarmarkReveal /></Suspense>
        <FinalSystem>
          <Suspense fallback={null}><PrototypeGuide /></Suspense>
        </FinalSystem>
        <DemoAndFindings />
      </main>
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode><App /></StrictMode>,
);

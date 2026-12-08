import { useRef } from 'react';
import { VAYLA_FACTS } from '@/lib/officialFacts';

export function Roadmap() {
  const trackRef = useRef<HTMLDivElement>(null);
  function scroll(direction: number) {
    trackRef.current?.scrollBy({ left: direction * 360, behavior: 'smooth' });
  }
  return (
    <section className="section" id="road">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="section-eyebrow">Product roadmap</span>
          <h2 className="section-title">A roadmap for <em>participation.</em></h2>
          <p className="section-deck">The v4.0 draft outlines plans from December 2026 through 2027. Timing and availability may change.</p>
        </div>
        <div className="road-wrap reveal">
          <div className="road-arrows">
            <button className="road-arrow" onClick={() => scroll(-1)} aria-label="Previous">Previous</button>
            <button className="road-arrow" onClick={() => scroll(1)} aria-label="Next">Next</button>
          </div>
          <div className="road-track" ref={trackRef}>
            {VAYLA_FACTS.roadmap.map(phase => (
              <div key={phase.stage} className="road-card">
                <div className="stage">{phase.stage}</div>
                <p className="desc">{phase.desc}</p>
                <ul>{phase.items.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

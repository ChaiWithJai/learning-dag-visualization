import { HISTORICAL_ERAS, BLOOM_LEVELS, KIRKPATRICK_LEVELS } from '../data/historicalModels';
import { ERA_INFLUENCES } from '../data/lineage';

interface LegendProps {
  mode: 'lineage' | 'recipes' | 'practice';
}

export function Legend({ mode }: LegendProps) {
  // Lineage View
  if (mode === 'lineage') {
    return (
      <div className="legend">
        <h2>Intellectual Lineage</h2>
        <p className="subtitle">The thinkers and ideas that shaped learning theory</p>

        <div className="section">
          <h3>The Story</h3>
          <p style={{ fontSize: '0.75rem', color: '#888', lineHeight: 1.5 }}>
            Learning theory evolved through <strong>7 paradigm shifts</strong> over 70+ years.
            Each era built on (or rejected) what came before. Click any thinker,
            idea, or era to explore the connections.
          </p>
        </div>

        <div className="section">
          <h3>Eras</h3>
          <div className="color-list">
            {ERA_INFLUENCES.map((era) => (
              <div key={era.era} className="color-item">
                <span className="color-dot" style={{ backgroundColor: era.color }}></span>
                <span><strong>{era.era}</strong>: {era.dominantParadigm}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="section">
          <h3>Reading the Chart</h3>
          <ul style={{ fontSize: '0.7rem', color: '#666', paddingLeft: '1rem', lineHeight: 1.8 }}>
            <li><strong>Top row</strong> = Timeline of eras</li>
            <li><strong>Circles</strong> = Thinkers (initials)</li>
            <li><strong>Pills</strong> = Ideas/frameworks</li>
            <li><strong>Lines</strong> = Influence relationships</li>
            <li><strong>Green dot</strong> = Still used today</li>
          </ul>
        </div>

        <div className="section insight">
          <h3>Key Pattern</h3>
          <p>
            The foundational ideas (Bloom, Gagné, Kirkpatrick) from the <strong>1950s-80s</strong>
            still form the backbone. Each subsequent era added new dimensions:
            experience (70s), community (90s-2010s), and now AI (2020s).
          </p>
        </div>
      </div>
    );
  }

  // Recipes View (2D)
  if (mode === 'recipes') {
    return (
      <div className="legend">
        <h2>Historical Recipes</h2>
        <p className="subtitle">How each era mixed the frameworks</p>

        <div className="section">
          <h3>The Mental Model</h3>
          <p style={{ fontSize: '0.75rem', color: '#888', lineHeight: 1.5 }}>
            Each decade chose different "ingredients" from three frameworks:
            <strong> Gagné</strong> (what to do in a session),
            <strong> Bloom</strong> (how deep to go),
            <strong> Kirkpatrick</strong> (when to measure).
          </p>
        </div>

        <div className="section">
          <h3>Reading the Chart</h3>
          <ul style={{ fontSize: '0.7rem', color: '#666', paddingLeft: '1rem', lineHeight: 1.8 }}>
            <li><strong>Colored bars</strong> = Gagné events emphasized</li>
            <li><strong>Dots (right)</strong> = Bloom levels targeted</li>
            <li><strong>L# (bottom)</strong> = Kirkpatrick level measured</li>
            <li><strong>Click any era</strong> = See the full recipe</li>
          </ul>
        </div>

        <div className="section">
          <h3>Eras at a Glance</h3>
          <div className="color-list">
            {HISTORICAL_ERAS.map((era) => (
              <div key={era.id} className="color-item">
                <span className="color-dot" style={{ backgroundColor: era.color }}></span>
                <span><strong>{era.years}</strong>: {era.tagline}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="section insight">
          <h3>Key Insight</h3>
          <p>
            The pendulum swings between <strong>measurable</strong> (1950s, 80s, 2000s) and
            <strong> experiential</strong> (70s, 90s, 2010s). The 2020s attempt synthesis:
            AI handles information transfer, humans handle transformation.
          </p>
        </div>
      </div>
    );
  }

  // Practice View (3D)
  return (
    <div className="legend">
      <h2>Your Practice Map</h2>
      <p className="subtitle">Where you spend your instructional design energy</p>

      <div className="section">
        <h3>The Three Axes</h3>
        <ul style={{ fontSize: '0.75rem', color: '#888', paddingLeft: '1rem', lineHeight: 1.6 }}>
          <li><strong>X (left→right):</strong> Gagné Event (session flow)</li>
          <li><strong>Y (bottom→top):</strong> Bloom Level (cognitive depth)</li>
          <li><strong>Z (front→back):</strong> Kirkpatrick (measurement timing)</li>
        </ul>
      </div>

      <div className="section">
        <h3>Bloom Levels (Color)</h3>
        <div className="color-list">
          {BLOOM_LEVELS.map((level) => (
            <div key={level.id} className="color-item">
              <span className="color-dot" style={{ backgroundColor: level.color }}></span>
              <span>{level.name} ({level.verb})</span>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <h3>Kirkpatrick Planes (Z)</h3>
        <div className="color-list">
          {KIRKPATRICK_LEVELS.map((level) => (
            <div key={level.id} className="color-item">
              <span className="color-dot" style={{
                backgroundColor: ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444'][level.id - 1]
              }}></span>
              <span>L{level.id}: {level.name} — {level.timing}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <h3>Visual Encoding</h3>
        <ul style={{ fontSize: '0.7rem', color: '#666', paddingLeft: '1rem', lineHeight: 1.8 }}>
          <li><strong>Node size</strong> = How often you do this</li>
          <li><strong>Cyan glow</strong> = AI-assisted moments</li>
          <li><strong>Lines</strong> = Dependencies (what leads to what)</li>
        </ul>
      </div>

      <div className="section controls">
        <h3>Controls</h3>
        <ul>
          <li><strong>Left-drag:</strong> Rotate view</li>
          <li><strong>Right-drag:</strong> Pan</li>
          <li><strong>Scroll:</strong> Zoom</li>
          <li><strong>Hover:</strong> See moment details</li>
        </ul>
      </div>

      <div className="section insight">
        <h3>Key Insight</h3>
        <p>
          Notice where your practice clusters. Are you spending time in
          <strong> Events 1-4</strong> (presenting) or <strong>5-9</strong> (practicing/applying)?
          Are you measuring at <strong>L1/L2</strong> (immediate) or <strong>L3/L4</strong> (long-term)?
        </p>
      </div>
    </div>
  );
}

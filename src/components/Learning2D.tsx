import { useState } from 'react';
import {
  HISTORICAL_ERAS,
  GAGNE_EVENTS,
  BLOOM_LEVELS,
  KIRKPATRICK_LEVELS,
  type EraRecipe
} from '../data/historicalModels';

interface Learning2DProps {
  xAxis: string;
  yAxis: string;
}

// Era detail card
function EraCard({ era, onClose }: { era: EraRecipe; onClose: () => void }) {
  return (
    <div className="era-card-overlay" onClick={onClose}>
      <div className="era-card" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>

        <div className="era-header" style={{ borderColor: era.color }}>
          <span className="era-badge" style={{ backgroundColor: era.color }}>{era.years}</span>
          <div>
            <h2>{era.name}</h2>
            <p className="tagline">"{era.tagline}"</p>
          </div>
        </div>

        <div className="era-content">
          <div className="recipe-section">
            <h3>The Recipe</h3>
            <div className="recipe-grid">
              <div className="recipe-item">
                <h4>Gagné Events Used</h4>
                <div className="event-pills">
                  {era.recipe.gagneEvents.map(e => (
                    <span key={e} className="pill" style={{ backgroundColor: era.color }}>
                      E{e}: {GAGNE_EVENTS.find(g => g.id === e)?.short}
                    </span>
                  ))}
                </div>
              </div>
              <div className="recipe-item">
                <h4>Bloom Target</h4>
                <div className="bloom-range">
                  {BLOOM_LEVELS.slice(era.recipe.bloomRange[0] - 1, era.recipe.bloomRange[1]).map(b => (
                    <span key={b.id} className="pill" style={{ backgroundColor: b.color }}>
                      {b.name}
                    </span>
                  ))}
                </div>
              </div>
              <div className="recipe-item">
                <h4>Kirkpatrick Measure</h4>
                <span className="pill kirkpatrick">
                  L{era.recipe.kirkpatrickFocus}: {KIRKPATRICK_LEVELS.find(k => k.id === era.recipe.kirkpatrickFocus)?.name}
                </span>
              </div>
            </div>
          </div>

          <div className="analysis-grid">
            <div className="analysis-item worked">
              <h4>What Worked</h4>
              <p>{era.whatWorked}</p>
            </div>
            <div className="analysis-item failed">
              <h4>What Failed</h4>
              <p>{era.whatFailed}</p>
            </div>
          </div>

          <div className="legacy-section">
            <h4>Modern Legacy</h4>
            <p>{era.modernLegacy}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Learning2D({ }: Learning2DProps) {
  const [selectedEra, setSelectedEra] = useState<EraRecipe | null>(null);
  const [hoveredEra, setHoveredEra] = useState<EraRecipe | null>(null);

  // Visualization dimensions
  const width = 900;
  const height = 400;
  const padding = { top: 40, right: 40, bottom: 60, left: 120 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Era width in the timeline
  const eraWidth = chartWidth / HISTORICAL_ERAS.length;

  return (
    <div className="learning-2d">
      <div className="viz-container">
        <svg viewBox={`0 0 ${width} ${height}`} className="recipe-svg">
          {/* Y-axis: Gagné Events */}
          <g className="y-axis">
            <text
              x={padding.left - 10}
              y={padding.top - 15}
              textAnchor="end"
              fill="#888"
              fontSize="11"
              fontWeight="bold"
            >
              Gagné Events
            </text>
            {GAGNE_EVENTS.map((event, i) => (
              <g key={event.id}>
                <line
                  x1={padding.left}
                  y1={padding.top + (i / 8) * chartHeight}
                  x2={width - padding.right}
                  y2={padding.top + (i / 8) * chartHeight}
                  stroke="#222"
                  strokeWidth="1"
                />
                <text
                  x={padding.left - 8}
                  y={padding.top + (i / 8) * chartHeight + 4}
                  textAnchor="end"
                  fill="#666"
                  fontSize="10"
                >
                  E{event.id}: {event.short}
                </text>
              </g>
            ))}
          </g>

          {/* Era columns */}
          {HISTORICAL_ERAS.map((era, eraIndex) => {
            const x = padding.left + eraIndex * eraWidth;
            const isHovered = hoveredEra === era;
            const isSelected = selectedEra === era;

            return (
              <g
                key={era.id}
                className="era-column"
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedEra(era)}
                onMouseEnter={() => setHoveredEra(era)}
                onMouseLeave={() => setHoveredEra(null)}
              >
                {/* Era background */}
                <rect
                  x={x}
                  y={padding.top}
                  width={eraWidth}
                  height={chartHeight}
                  fill={era.color}
                  opacity={isHovered || isSelected ? 0.15 : 0.05}
                />

                {/* Era label at bottom */}
                <text
                  x={x + eraWidth / 2}
                  y={height - padding.bottom + 20}
                  textAnchor="middle"
                  fill={isHovered ? "#fff" : "#888"}
                  fontSize="11"
                  fontWeight={isHovered ? "bold" : "normal"}
                >
                  {era.years}
                </text>
                <text
                  x={x + eraWidth / 2}
                  y={height - padding.bottom + 35}
                  textAnchor="middle"
                  fill="#666"
                  fontSize="9"
                >
                  {era.name.replace(" Era", "")}
                </text>

                {/* Gagné events highlight bar */}
                {era.recipe.gagneEvents.map(eventId => {
                  const y = padding.top + ((eventId - 1) / 8) * chartHeight;
                  return (
                    <rect
                      key={eventId}
                      x={x + 4}
                      y={y - 8}
                      width={eraWidth - 8}
                      height={16}
                      rx={4}
                      fill={era.color}
                      opacity={isHovered ? 0.9 : 0.6}
                    />
                  );
                })}

                {/* Bloom range indicator (right side of column) */}
                <g className="bloom-indicator">
                  {BLOOM_LEVELS.slice(era.recipe.bloomRange[0] - 1, era.recipe.bloomRange[1]).map((bloom, i) => (
                    <circle
                      key={bloom.id}
                      cx={x + eraWidth - 12}
                      cy={padding.top + 20 + i * 14}
                      r={5}
                      fill={bloom.color}
                      opacity={isHovered ? 1 : 0.6}
                    />
                  ))}
                </g>

                {/* Kirkpatrick level indicator (bottom of bars) */}
                <text
                  x={x + eraWidth / 2}
                  y={padding.top + chartHeight - 10}
                  textAnchor="middle"
                  fill={era.color}
                  fontSize="10"
                  fontWeight="bold"
                >
                  L{era.recipe.kirkpatrickFocus}
                </text>
              </g>
            );
          })}

          {/* Connection lines between eras */}
          {HISTORICAL_ERAS.slice(0, -1).map((era, i) => {
            const nextEra = HISTORICAL_ERAS[i + 1];
            const x1 = padding.left + i * eraWidth + eraWidth / 2;
            const x2 = padding.left + (i + 1) * eraWidth + eraWidth / 2;
            // Connect from the last event of this era to first event of next
            const y1 = padding.top + ((Math.max(...era.recipe.gagneEvents) - 1) / 8) * chartHeight;
            const y2 = padding.top + ((Math.min(...nextEra.recipe.gagneEvents) - 1) / 8) * chartHeight;

            return (
              <path
                key={`conn-${i}`}
                d={`M ${x1} ${y1} C ${x1 + eraWidth / 2} ${y1}, ${x2 - eraWidth / 2} ${y2}, ${x2} ${y2}`}
                fill="none"
                stroke={nextEra.color}
                strokeWidth="2"
                strokeDasharray="4,4"
                opacity="0.4"
              />
            );
          })}
        </svg>

        {/* Legend */}
        <div className="recipe-legend">
          <div className="legend-item">
            <span className="legend-label">Bars</span>
            <span className="legend-desc">= Gagné events emphasized</span>
          </div>
          <div className="legend-item">
            <span className="legend-label">Dots</span>
            <span className="legend-desc">= Bloom levels targeted</span>
          </div>
          <div className="legend-item">
            <span className="legend-label">L#</span>
            <span className="legend-desc">= Kirkpatrick measurement level</span>
          </div>
          <div className="legend-item">
            <span className="legend-label">Click</span>
            <span className="legend-desc">= See full recipe details</span>
          </div>
        </div>
      </div>

      {/* Era detail card */}
      {selectedEra && (
        <EraCard era={selectedEra} onClose={() => setSelectedEra(null)} />
      )}
    </div>
  );
}

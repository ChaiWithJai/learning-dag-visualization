import { useState, useMemo } from 'react';
import {
  ERA_INFLUENCES,
  THINKERS,
  IDEAS,
  type Thinker,
  type Idea,
  type EraInfluence
} from '../data/lineage';

interface LineageProps {}

// Detail panel for selected item
function DetailPanel({
  item,
  type,
  onClose
}: {
  item: Thinker | Idea | EraInfluence;
  type: 'thinker' | 'idea' | 'era';
  onClose: () => void;
}) {
  if (type === 'thinker') {
    const thinker = item as Thinker;
    const theirIdeas = IDEAS.filter(i => i.thinkerId === thinker.id);

    return (
      <div className="lineage-detail">
        <button className="close-btn" onClick={onClose}>×</button>
        <div className="detail-header">
          <div className="avatar">{thinker.name.split(' ').map(n => n[0]).join('')}</div>
          <div>
            <h3>{thinker.name}</h3>
            <p className="meta">{thinker.role} · {thinker.years}</p>
            {thinker.affiliation && <p className="affiliation">{thinker.affiliation}</p>}
          </div>
        </div>
        <div className="detail-content">
          <h4>Key Contributions</h4>
          <div className="idea-list">
            {theirIdeas.map(idea => (
              <div key={idea.id} className="idea-chip" style={{ borderColor: idea.color }}>
                <strong>{idea.name}</strong> ({idea.year})
                <p>{idea.keyInsight}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'idea') {
    const idea = item as Idea;
    const thinker = THINKERS.find(t => t.id === idea.thinkerId);
    const influences = IDEAS.filter(i => idea.influencedBy.includes(i.id));
    const influenced = IDEAS.filter(i => i.influencedBy.includes(idea.id));

    return (
      <div className="lineage-detail">
        <button className="close-btn" onClick={onClose}>×</button>
        <div className="detail-header" style={{ borderLeftColor: idea.color }}>
          <div>
            <h3>{idea.name}</h3>
            <p className="meta">
              {thinker?.name} · {idea.year}
              {idea.stillUsed && <span className="still-used">Still used today</span>}
            </p>
          </div>
        </div>
        <div className="detail-content">
          <div className="key-insight">
            <h4>Key Insight</h4>
            <p>"{idea.keyInsight}"</p>
          </div>
          <p className="description">{idea.description}</p>

          {influences.length > 0 && (
            <div className="influences">
              <h4>Built On</h4>
              <div className="influence-chips">
                {influences.map(inf => (
                  <span key={inf.id} className="chip" style={{ backgroundColor: inf.color }}>
                    {inf.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {influenced.length > 0 && (
            <div className="influences">
              <h4>Influenced</h4>
              <div className="influence-chips">
                {influenced.map(inf => (
                  <span key={inf.id} className="chip" style={{ backgroundColor: inf.color }}>
                    {inf.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Era
  const era = item as EraInfluence;
  const eraThinkers = THINKERS.filter(t => era.thinkerIds.includes(t.id));
  const eraIdeas = IDEAS.filter(i => era.ideaIds.includes(i.id));

  return (
    <div className="lineage-detail">
      <button className="close-btn" onClick={onClose}>×</button>
      <div className="detail-header era-header" style={{ borderLeftColor: era.color }}>
        <div>
          <span className="era-badge" style={{ backgroundColor: era.color }}>{era.era}</span>
          <h3>{era.dominantParadigm}</h3>
          <p className="key-question">"{era.keyQuestion}"</p>
        </div>
      </div>
      <div className="detail-content">
        <h4>Key Thinkers</h4>
        <div className="thinker-list">
          {eraThinkers.map(t => (
            <div key={t.id} className="thinker-mini">
              <span className="avatar-mini">{t.name.split(' ').map(n => n[0]).join('')}</span>
              <span>{t.name}</span>
            </div>
          ))}
        </div>

        <h4>Key Ideas</h4>
        <div className="idea-list">
          {eraIdeas.map(idea => (
            <div key={idea.id} className="idea-chip" style={{ borderColor: idea.color }}>
              <strong>{idea.name}</strong>
              <p>{idea.keyInsight}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Lineage({}: LineageProps) {
  const [selectedItem, setSelectedItem] = useState<{
    item: Thinker | Idea | EraInfluence;
    type: 'thinker' | 'idea' | 'era';
  } | null>(null);
  const [hoveredIdea, setHoveredIdea] = useState<string | null>(null);

  // Layout calculations
  const width = 1000;
  const height = 600;
  const padding = { top: 60, right: 40, bottom: 40, left: 40 };
  const eraWidth = (width - padding.left - padding.right) / ERA_INFLUENCES.length;
  const timelineY = 100;
  const thinkerY = 180;
  const ideaStartY = 280;

  // Calculate idea positions
  const ideaPositions = useMemo(() => {
    const positions: Map<string, { x: number; y: number }> = new Map();

    ERA_INFLUENCES.forEach((era, eraIndex) => {
      const eraX = padding.left + eraIndex * eraWidth + eraWidth / 2;
      const eraIdeas = IDEAS.filter(i => era.ideaIds.includes(i.id));

      eraIdeas.forEach((idea, ideaIndex) => {
        const offset = (ideaIndex - (eraIdeas.length - 1) / 2) * 30;
        positions.set(idea.id, {
          x: eraX + offset,
          y: ideaStartY + ideaIndex * 50
        });
      });
    });

    return positions;
  }, []);

  // Calculate influence lines
  const influenceLines = useMemo(() => {
    const lines: { from: string; to: string; fromPos: { x: number; y: number }; toPos: { x: number; y: number } }[] = [];

    IDEAS.forEach(idea => {
      const toPos = ideaPositions.get(idea.id);
      if (!toPos) return;

      idea.influencedBy.forEach(fromId => {
        const fromPos = ideaPositions.get(fromId);
        if (fromPos) {
          lines.push({ from: fromId, to: idea.id, fromPos, toPos });
        }
      });
    });

    return lines;
  }, [ideaPositions]);

  return (
    <div className="lineage-view">
      <div className="lineage-container">
        <svg viewBox={`0 0 ${width} ${height}`} className="lineage-svg">
          {/* Era columns */}
          {ERA_INFLUENCES.map((era, index) => {
            const x = padding.left + index * eraWidth;

            return (
              <g key={era.era} className="era-column">
                {/* Era background */}
                <rect
                  x={x}
                  y={padding.top}
                  width={eraWidth}
                  height={height - padding.top - padding.bottom}
                  fill={era.color}
                  opacity={0.05}
                  onClick={() => setSelectedItem({ item: era, type: 'era' })}
                  style={{ cursor: 'pointer' }}
                />

                {/* Era label */}
                <text
                  x={x + eraWidth / 2}
                  y={timelineY - 30}
                  textAnchor="middle"
                  fill={era.color}
                  fontSize="14"
                  fontWeight="bold"
                >
                  {era.era}
                </text>
                <text
                  x={x + eraWidth / 2}
                  y={timelineY - 12}
                  textAnchor="middle"
                  fill="#666"
                  fontSize="10"
                >
                  {era.dominantParadigm}
                </text>

                {/* Timeline dot */}
                <circle
                  cx={x + eraWidth / 2}
                  cy={timelineY}
                  r={8}
                  fill={era.color}
                  onClick={() => setSelectedItem({ item: era, type: 'era' })}
                  style={{ cursor: 'pointer' }}
                />
              </g>
            );
          })}

          {/* Timeline line */}
          <line
            x1={padding.left}
            y1={timelineY}
            x2={width - padding.right}
            y2={timelineY}
            stroke="#333"
            strokeWidth="2"
          />

          {/* Thinkers row */}
          {ERA_INFLUENCES.map((era, eraIndex) => {
            const eraX = padding.left + eraIndex * eraWidth + eraWidth / 2;
            const eraThinkers = THINKERS.filter(t => era.thinkerIds.includes(t.id));

            return eraThinkers.map((thinker, tIndex) => {
              const offset = (tIndex - (eraThinkers.length - 1) / 2) * 50;

              return (
                <g
                  key={thinker.id}
                  transform={`translate(${eraX + offset}, ${thinkerY})`}
                  onClick={() => setSelectedItem({ item: thinker, type: 'thinker' })}
                  style={{ cursor: 'pointer' }}
                >
                  <circle r={18} fill={era.color} opacity={0.8} />
                  <text
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="white"
                    fontSize="10"
                    fontWeight="bold"
                  >
                    {thinker.name.split(' ').map(n => n[0]).join('')}
                  </text>
                  <text
                    y={30}
                    textAnchor="middle"
                    fill="#888"
                    fontSize="9"
                  >
                    {thinker.name.split(' ').pop()}
                  </text>
                </g>
              );
            });
          })}

          {/* Influence lines */}
          {influenceLines.map((line, i) => {
            const isHighlighted = hoveredIdea === line.from || hoveredIdea === line.to;
            const idea = IDEAS.find(id => id.id === line.to);

            return (
              <path
                key={i}
                d={`M ${line.fromPos.x} ${line.fromPos.y + 15}
                    C ${line.fromPos.x} ${(line.fromPos.y + line.toPos.y) / 2},
                      ${line.toPos.x} ${(line.fromPos.y + line.toPos.y) / 2},
                      ${line.toPos.x} ${line.toPos.y - 15}`}
                fill="none"
                stroke={idea?.color || '#444'}
                strokeWidth={isHighlighted ? 2 : 1}
                opacity={isHighlighted ? 0.8 : 0.3}
                markerEnd="url(#arrowhead)"
              />
            );
          })}

          {/* Arrow marker */}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="6"
              markerHeight="6"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path d="M 0 0 L 6 3 L 0 6 Z" fill="#666" />
            </marker>
          </defs>

          {/* Ideas */}
          {IDEAS.map(idea => {
            const pos = ideaPositions.get(idea.id);
            if (!pos) return null;

            const isHovered = hoveredIdea === idea.id;
            const isConnected = influenceLines.some(
              l => (l.from === idea.id || l.to === idea.id) && (l.from === hoveredIdea || l.to === hoveredIdea)
            );

            return (
              <g
                key={idea.id}
                transform={`translate(${pos.x}, ${pos.y})`}
                onMouseEnter={() => setHoveredIdea(idea.id)}
                onMouseLeave={() => setHoveredIdea(null)}
                onClick={() => setSelectedItem({ item: idea, type: 'idea' })}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={-55}
                  y={-12}
                  width={110}
                  height={24}
                  rx={12}
                  fill={idea.color}
                  opacity={isHovered || isConnected ? 1 : 0.7}
                  stroke={isHovered ? '#fff' : 'transparent'}
                  strokeWidth={2}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontSize="9"
                  fontWeight={isHovered ? 'bold' : 'normal'}
                >
                  {idea.name.length > 18 ? idea.name.slice(0, 16) + '...' : idea.name}
                </text>
                {idea.stillUsed && (
                  <circle cx={50} cy={0} r={4} fill="#22c55e" />
                )}
              </g>
            );
          })}

          {/* Labels */}
          <text x={padding.left} y={thinkerY - 20} fill="#555" fontSize="11">
            THINKERS
          </text>
          <text x={padding.left} y={ideaStartY - 20} fill="#555" fontSize="11">
            IDEAS (hover to see influences)
          </text>
        </svg>

        {/* Legend */}
        <div className="lineage-legend">
          <div className="legend-item">
            <span className="legend-dot still-used"></span>
            <span>Still used today</span>
          </div>
          <div className="legend-item">
            <span className="legend-line"></span>
            <span>Influenced by (hover to see)</span>
          </div>
        </div>
      </div>

      {/* Detail panel */}
      {selectedItem && (
        <div className="detail-overlay" onClick={() => setSelectedItem(null)}>
          <div onClick={e => e.stopPropagation()}>
            <DetailPanel
              item={selectedItem.item}
              type={selectedItem.type}
              onClose={() => setSelectedItem(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

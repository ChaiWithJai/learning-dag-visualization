import { useMemo, useState } from 'react';
import { Line, Text, Sphere, Html } from '@react-three/drei';
import * as THREE from 'three';
import {
  MY_PRACTICE,
  FREQUENCY_SIZE,
  type LearningMoment
} from '../data/personalPractice';
import { GAGNE_EVENTS, BLOOM_LEVELS, KIRKPATRICK_LEVELS } from '../data/historicalModels';

// Node component for a learning moment
function PracticeNode({
  moment,
  position,
  onHover,
  isHighlighted
}: {
  moment: LearningMoment;
  position: [number, number, number];
  onHover: (m: LearningMoment | null) => void;
  isHighlighted: boolean;
}) {
  const bloomColor = BLOOM_LEVELS[moment.bloomLevel - 1]?.color || '#888';
  const size = FREQUENCY_SIZE[moment.frequency] * 0.3;

  return (
    <group position={position}>
      {/* Outer glow for AI-assisted */}
      {moment.aiAssisted && (
        <Sphere args={[size + 0.08, 16, 16]}>
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.3} />
        </Sphere>
      )}

      {/* Main node */}
      <Sphere
        args={[size, 16, 16]}
        onPointerOver={() => onHover(moment)}
        onPointerOut={() => onHover(null)}
      >
        <meshStandardMaterial
          color={bloomColor}
          emissive={isHighlighted ? bloomColor : '#000'}
          emissiveIntensity={isHighlighted ? 0.5 : 0}
        />
      </Sphere>

      {/* Label on hover */}
      {isHighlighted && (
        <Html
          position={[0, size + 0.3, 0]}
          center
          style={{
            background: 'rgba(0,0,0,0.85)',
            padding: '8px 12px',
            borderRadius: '6px',
            color: 'white',
            fontSize: '12px',
            whiteSpace: 'nowrap',
            border: `1px solid ${bloomColor}`,
            pointerEvents: 'none'
          }}
        >
          <div style={{ fontWeight: 'bold' }}>{moment.label}</div>
          <div style={{ fontSize: '10px', color: '#888', marginTop: '4px' }}>
            E{moment.gagneEvent} · {BLOOM_LEVELS[moment.bloomLevel - 1]?.name} · L{moment.kirkpatrickLevel}
          </div>
          {moment.aiAssisted && (
            <div style={{ fontSize: '9px', color: '#22d3ee', marginTop: '2px' }}>
              AI-assisted
            </div>
          )}
        </Html>
      )}
    </group>
  );
}

// Edge between nodes
function PracticeEdge({
  start,
  end,
  color,
  aiAssisted
}: {
  start: [number, number, number];
  end: [number, number, number];
  color: string;
  aiAssisted: boolean;
}) {
  const midPoint: [number, number, number] = [
    (start[0] + end[0]) / 2,
    (start[1] + end[1]) / 2 + 0.3,
    (start[2] + end[2]) / 2
  ];

  const curve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(...start),
    new THREE.Vector3(...midPoint),
    new THREE.Vector3(...end)
  );

  return (
    <Line
      points={curve.getPoints(20)}
      color={aiAssisted ? '#22d3ee' : color}
      lineWidth={aiAssisted ? 2 : 1.5}
      opacity={0.5}
      transparent
      dashed={!aiAssisted}
      dashSize={0.1}
      dashScale={5}
    />
  );
}

// Axis labels
function AxisLabels() {
  return (
    <group>
      {/* X-Axis: Gagné Events */}
      <Text position={[4, -0.8, 5]} fontSize={0.25} color="#666">
        Gagné Events (Session Flow) →
      </Text>
      {GAGNE_EVENTS.filter((_, i) => i % 2 === 0).map((event) => (
        <Text
          key={event.id}
          position={[(event.id - 5) * 0.8, -0.5, 5]}
          fontSize={0.15}
          color="#444"
        >
          E{event.id}
        </Text>
      ))}

      {/* Y-Axis: Bloom Levels */}
      <Text position={[-4.5, 3, 5]} fontSize={0.25} color="#666" rotation={[0, 0, Math.PI / 2]}>
        Bloom (Cognitive Depth) ↑
      </Text>
      {BLOOM_LEVELS.map((level) => (
        <Text
          key={level.id}
          position={[-4, level.id - 0.5, 5]}
          fontSize={0.12}
          color={level.color}
          anchorX="right"
        >
          {level.name}
        </Text>
      ))}

      {/* Z-Axis: Kirkpatrick */}
      <Text position={[0, -0.8, 9]} fontSize={0.25} color="#666">
        Kirkpatrick (Measurement Time) →
      </Text>
      {KIRKPATRICK_LEVELS.map((level) => (
        <Text
          key={level.id}
          position={[-3.5, -0.5, (level.id - 1) * 3 + 1]}
          fontSize={0.12}
          color="#555"
        >
          L{level.id}: {level.name}
        </Text>
      ))}
    </group>
  );
}

// Kirkpatrick measurement plane
function KirkpatrickPlane({ level, zPosition }: { level: number; zPosition: number }) {
  const colors = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444'];

  return (
    <group position={[0, 3, zPosition]}>
      <mesh rotation={[0, 0, 0]}>
        <planeGeometry args={[8, 6]} />
        <meshBasicMaterial
          color={colors[level - 1]}
          transparent
          opacity={0.05}
          side={THREE.DoubleSide}
        />
      </mesh>
      <Line
        points={[[-4, -3, 0], [4, -3, 0], [4, 3, 0], [-4, 3, 0], [-4, -3, 0]]}
        color={colors[level - 1]}
        lineWidth={1}
        opacity={0.3}
        transparent
      />
    </group>
  );
}

export function LearningSpiral() {
  const [hoveredMoment, setHoveredMoment] = useState<LearningMoment | null>(null);

  // Calculate 3D positions for each moment
  const positions = useMemo(() => {
    const pos: Map<string, [number, number, number]> = new Map();

    MY_PRACTICE.forEach((moment) => {
      // X: Gagné event (1-9) → -3 to 3
      const x = (moment.gagneEvent - 5) * 0.75;

      // Y: Bloom level (1-6) → 0 to 6
      const y = moment.bloomLevel - 0.5;

      // Z: Kirkpatrick level (1-4) → 0 to 9
      const z = (moment.kirkpatrickLevel - 1) * 3 + 1;

      pos.set(moment.id, [x, y, z]);
    });

    return pos;
  }, []);

  // Calculate edges from dependencies
  const edges = useMemo(() => {
    const edgeList: {
      start: [number, number, number];
      end: [number, number, number];
      color: string;
      aiAssisted: boolean;
    }[] = [];

    MY_PRACTICE.forEach((moment) => {
      const endPos = positions.get(moment.id);
      if (!endPos) return;

      moment.dependencies.forEach((depId) => {
        const startPos = positions.get(depId);
        const depMoment = MY_PRACTICE.find(m => m.id === depId);
        if (startPos && depMoment) {
          edgeList.push({
            start: startPos,
            end: endPos,
            color: BLOOM_LEVELS[moment.bloomLevel - 1]?.color || '#888',
            aiAssisted: moment.aiAssisted && depMoment.aiAssisted
          });
        }
      });
    });

    return edgeList;
  }, [positions]);

  // Find highlighted nodes (hovered + dependencies)
  const highlightedIds = useMemo(() => {
    if (!hoveredMoment) return new Set<string>();

    const ids = new Set<string>([hoveredMoment.id]);
    hoveredMoment.dependencies.forEach(d => ids.add(d));

    // Also highlight nodes that depend on hovered
    MY_PRACTICE.forEach(m => {
      if (m.dependencies.includes(hoveredMoment.id)) {
        ids.add(m.id);
      }
    });

    return ids;
  }, [hoveredMoment]);

  return (
    <group>
      {/* Axis labels */}
      <AxisLabels />

      {/* Kirkpatrick measurement planes */}
      <KirkpatrickPlane level={1} zPosition={1} />
      <KirkpatrickPlane level={2} zPosition={4} />
      <KirkpatrickPlane level={3} zPosition={7} />
      <KirkpatrickPlane level={4} zPosition={10} />

      {/* Edges (dependencies) */}
      {edges.map((edge, i) => (
        <PracticeEdge
          key={i}
          start={edge.start}
          end={edge.end}
          color={edge.color}
          aiAssisted={edge.aiAssisted}
        />
      ))}

      {/* Practice nodes */}
      {MY_PRACTICE.map((moment) => {
        const pos = positions.get(moment.id);
        if (!pos) return null;

        return (
          <PracticeNode
            key={moment.id}
            moment={moment}
            position={pos}
            onHover={setHoveredMoment}
            isHighlighted={highlightedIds.has(moment.id)}
          />
        );
      })}

      {/* Floor grid */}
      <gridHelper
        args={[12, 12, '#333', '#222']}
        position={[0, -0.5, 5]}
        rotation={[0, 0, 0]}
      />
    </group>
  );
}

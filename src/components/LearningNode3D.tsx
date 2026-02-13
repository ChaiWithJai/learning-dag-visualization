import { useRef, useState } from 'react';
import { Sphere, Text, Line } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { LearningNode } from '../data/learningData';
import { BLOOM_COLORS } from '../data/learningData';

interface LearningNode3DProps {
  node: LearningNode;
  position: [number, number, number];
  onHover?: (node: LearningNode | null) => void;
  isHighlighted?: boolean;
}

export function LearningNode3D({ node, position, onHover, isHighlighted }: LearningNode3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle pulse when highlighted
      if (isHighlighted || hovered) {
        meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 3) * 0.1);
      } else {
        meshRef.current.scale.setScalar(1);
      }
    }
  });

  const color = BLOOM_COLORS[node.bloomLevel - 1];
  const size = 0.15 + (node.gagneEvent / 18); // Larger for later events

  return (
    <group position={position}>
      <Sphere
        ref={meshRef}
        args={[size, 16, 16]}
        onPointerOver={() => {
          setHovered(true);
          onHover?.(node);
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover?.(null);
        }}
      >
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered || isHighlighted ? 0.5 : 0.2}
          roughness={0.3}
          metalness={0.7}
        />
      </Sphere>

      {/* Node label on hover */}
      {(hovered || isHighlighted) && (
        <Text
          position={[0, size + 0.3, 0]}
          fontSize={0.15}
          color="white"
          anchorX="center"
          anchorY="bottom"
          outlineWidth={0.02}
          outlineColor="black"
        >
          {`${node.id}: ${node.label}`}
        </Text>
      )}
    </group>
  );
}

interface EdgeProps {
  start: [number, number, number];
  end: [number, number, number];
  color?: string;
  opacity?: number;
}

export function Edge({ start, end, color = "#ffffff", opacity = 0.4 }: EdgeProps) {
  const points = [new THREE.Vector3(...start), new THREE.Vector3(...end)];

  return (
    <Line
      points={points}
      color={color}
      lineWidth={1.5}
      opacity={opacity}
      transparent
    />
  );
}

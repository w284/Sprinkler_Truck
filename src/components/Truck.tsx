import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '../store/gameStore';
import * as THREE from 'three';

export const Truck = () => {
  const leftSprayRef = useRef<THREE.Mesh>(null);
  const rightSprayRef = useRef<THREE.Mesh>(null);
  const isLeftSpraying = useGameStore((state) => state.isLeftSpraying);
  const isRightSpraying = useGameStore((state) => state.isRightSpraying);

  useFrame(() => {
    // Animate water sprays
    if (leftSprayRef.current) {
      const targetScale = isLeftSpraying ? 1 : 0;
      leftSprayRef.current.scale.x = THREE.MathUtils.lerp(
        leftSprayRef.current.scale.x,
        targetScale,
        0.2
      );
    }

    if (rightSprayRef.current) {
      const targetScale = isRightSpraying ? 1 : 0;
      rightSprayRef.current.scale.x = THREE.MathUtils.lerp(
        rightSprayRef.current.scale.x,
        targetScale,
        0.2
      );
    }
  });

  return (
    <group position={[0, 0.5, 0]}>
      {/* Main chassis */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[1.5, 0.6, 2.5]} />
        <meshStandardMaterial color="#ff6b35" />
      </mesh>

      {/* Cabin */}
      <mesh position={[0, 1.3, 0.5]} castShadow>
        <boxGeometry args={[1.2, 0.8, 1.2]} />
        <meshStandardMaterial color="#e63946" />
      </mesh>

      {/* Windshield */}
      <mesh position={[0, 1.3, 1.1]} castShadow>
        <boxGeometry args={[1.0, 0.6, 0.1]} />
        <meshStandardMaterial color="#457b9d" transparent opacity={0.6} />
      </mesh>

      {/* Wheels */}
      <group>
        {/* Front left */}
        <mesh position={[-0.7, 0, 0.8]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
          <meshStandardMaterial color="#1d3557" />
        </mesh>
        {/* Front right */}
        <mesh position={[0.7, 0, 0.8]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
          <meshStandardMaterial color="#1d3557" />
        </mesh>
        {/* Back left */}
        <mesh position={[-0.7, 0, -0.8]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
          <meshStandardMaterial color="#1d3557" />
        </mesh>
        {/* Back right */}
        <mesh position={[0.7, 0, -0.8]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
          <meshStandardMaterial color="#1d3557" />
        </mesh>
      </group>

      {/* Water tank */}
      <mesh position={[0, 0.8, -0.8]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 1.2, 16]} />
        <meshStandardMaterial color="#a8dadc" metalness={0.5} roughness={0.3} />
      </mesh>

      {/* Left water spray effect */}
      <mesh ref={leftSprayRef} position={[-1.5, 0.5, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <planeGeometry args={[0, 2, 1]} />
        <meshStandardMaterial
          color="#4cc9f0"
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Right water spray effect */}
      <mesh ref={rightSprayRef} position={[1.5, 0.5, 0]} rotation={[0, 0, Math.PI / 4]}>
        <planeGeometry args={[0, 2, 1]} />
        <meshStandardMaterial
          color="#4cc9f0"
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Water spray particles - Left */}
      {isLeftSpraying && (
        <group position={[-0.8, 0.3, 0]}>
          {Array.from({ length: 5 }).map((_, i) => (
            <mesh
              key={`left-${i}`}
              position={[-0.3 - i * 0.2, 0, Math.random() * 0.5 - 0.25]}
            >
              <sphereGeometry args={[0.1, 8, 8]} />
              <meshStandardMaterial color="#4cc9f0" transparent opacity={0.8} />
            </mesh>
          ))}
        </group>
      )}

      {/* Water spray particles - Right */}
      {isRightSpraying && (
        <group position={[0.8, 0.3, 0]}>
          {Array.from({ length: 5 }).map((_, i) => (
            <mesh
              key={`right-${i}`}
              position={[0.3 + i * 0.2, 0, Math.random() * 0.5 - 0.25]}
            >
              <sphereGeometry args={[0.1, 8, 8]} />
              <meshStandardMaterial color="#4cc9f0" transparent opacity={0.8} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};

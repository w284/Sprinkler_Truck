import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { Truck } from './Truck';
import { Road } from './Road';
import { PedestrianManager } from './PedestrianManager';
import { GameLogic } from './GameLogic';
import * as THREE from 'three';

export const Scene = () => {
  return (
    <Canvas
      shadows
      gl={{ antialias: true }}
      onCreated={({ gl }) => {
        gl.setClearColor(new THREE.Color('#87ceeb'));
      }}
    >
      {/* Camera - Third person chase view */}
      <PerspectiveCamera
        makeDefault
        position={[0, 5, 10]}
        fov={60}
        rotation={[-Math.PI / 6, 0, 0]}
      />

      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[10, 20, 10]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <hemisphereLight args={['#87ceeb', '#6b8e23', 0.5]} />

      {/* Ground plane (for shadows and depth) */}
      <mesh receiveShadow position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#7cb342" />
      </mesh>

      {/* Game Components */}
      <Truck />
      <Road />
      <PedestrianManager />
      <GameLogic />

      {/* Fog for depth */}
      <fog attach="fog" args={['#87ceeb', 20, 60]} />
    </Canvas>
  );
};

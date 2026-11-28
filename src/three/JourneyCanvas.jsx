import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import CameraRig from './CameraRig.jsx';
import Lights from './Lights.jsx';
import Workspace from './Workspace.jsx';
import StationMarkers from './StationMarkers.jsx';

const BG = '#0B0E14';

// Loaded with React.lazy so a path that never mounts it never downloads Three.js.
export default function JourneyCanvas() {
  const [ready, setReady] = useState(false);
  return (
    <div className={`journey-canvas${ready ? ' is-ready' : ''}`} aria-hidden="true">
      <Canvas
        // PCFSoftShadowMap was removed in three r18x; PCFShadowMap is soft by default now.
        shadows={{ type: THREE.PCFShadowMap }}
        dpr={[1, 2]}
        camera={{ fov: 45, near: 0.1, far: 80, position: [0, 2.2, 7] }}
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
        onCreated={() => setReady(true)}
      >
        <color attach="background" args={[BG]} />
        <fogExp2 attach="fog" args={[BG, 0.02]} />
        <Lights />
        <Workspace />
        <StationMarkers />
        <CameraRig />
      </Canvas>
    </div>
  );
}

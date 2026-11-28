import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { STATIONS } from './stations.js';
import { journey, stationProgress } from '../state/journey.js';

// Phase 1 placeholder: one cube per station, sitting at the camera's look target.
// Demonstrates (a) scene gating — only the active station and its neighbours are
// visible — and (b) scroll-driven local progress: each cube rotates and fills from
// grey to --pass as its station's range progresses, and reverses scrolling back.
const IDLE = { r: 0x8a / 255, g: 0x94 / 255, b: 0xa6 / 255 };
const PASS = { r: 0x22 / 255, g: 0xd3 / 255, b: 0xa0 / 255 };

function Marker({ index, position }) {
  const mesh = useRef();
  const mat = useRef();
  useFrame(() => {
    const m = mesh.current;
    if (!m) return;
    m.visible = Math.abs(journey.station - index) <= 1;
    if (!m.visible) return;
    const p = stationProgress(journey.offset, index);
    m.rotation.y = p * Math.PI;
    m.rotation.x = p * Math.PI * 0.25;
    mat.current.color.setRGB(
      IDLE.r + (PASS.r - IDLE.r) * p,
      IDLE.g + (PASS.g - IDLE.g) * p,
      IDLE.b + (PASS.b - IDLE.b) * p,
    );
    mat.current.emissiveIntensity = p * 0.6;
  });
  return (
    <mesh ref={mesh} position={position} castShadow>
      <boxGeometry args={[0.6, 0.6, 0.6]} />
      <meshStandardMaterial ref={mat} color="#8A94A6" emissive="#22D3A0" emissiveIntensity={0} roughness={0.4} />
    </mesh>
  );
}

export default function StationMarkers() {
  return STATIONS.map((s, i) => <Marker key={s.name} index={i} position={s.look} />);
}

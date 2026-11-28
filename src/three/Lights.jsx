import { Environment, Lightformer } from '@react-three/drei';

// Same rig in every scene so the nine stations read as one continuous world.
// Rim colour is --pass (#22D3A0) at low saturation.
const RIM = '#7fbfac';

export default function Lights({ shadows = true }) {
  return (
    <>
      <ambientLight intensity={0.25} color="#3A4458" />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.6}
        color="#ffffff"
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-camera-far={40}
      />
      <directionalLight position={[-6, 4, -5]} intensity={0.8} color={RIM} />
      {/* Procedural environment built from light formers — no HDRI download. */}
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={1.2} color="#ffffff" position={[0, 5, -5]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={0.5} color={RIM} position={[-5, 2, 3]} scale={[4, 4, 1]} />
        <Lightformer form="rect" intensity={0.3} color="#60A5FA" position={[5, 1, 3]} scale={[4, 4, 1]} />
      </Environment>
    </>
  );
}

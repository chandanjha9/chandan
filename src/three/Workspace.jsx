// Static environment geometry. Phase 1: floor and a faint layout grid only.
export default function Workspace() {
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, -6]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#141A24" roughness={0.95} />
      </mesh>
      <gridHelper args={[60, 60, '#263040', '#1C2432']} position={[0, 0.001, -6]} />
    </group>
  );
}

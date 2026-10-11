import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getLambda } from '../lambda/lambda';

export function MeridianArtifact() {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const plates = useMemo(() => Array.from({ length: 18 }, (_, index) => ({
    angle: (index / 18) * Math.PI * 2,
    radius: 1.45 + (index % 3) * 0.16,
    y: ((index % 6) - 2.5) * 0.27,
  })), []);

  useFrame(({ pointer, clock }, delta) => {
    const root = group.current;
    if (!root) return;
    const lambda = getLambda();
    root.rotation.y += delta * (0.08 + lambda * 0.08);
    root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, pointer.y * 0.12, 0.035);
    root.rotation.z = THREE.MathUtils.lerp(root.rotation.z, -pointer.x * 0.1, 0.035);
    if (core.current) {
      const pulse = 1 + Math.sin(clock.elapsedTime * 1.4) * 0.045;
      core.current.scale.setScalar(pulse * (0.88 + lambda * 0.18));
      const material = core.current.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = 0.7 + lambda * 1.1;
    }
  });

  return (
    <group ref={group}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.72, 3]} />
        <meshStandardMaterial color="#405bd6" emissive="#243fbd" emissiveIntensity={1.2} roughness={0.22} metalness={0.55} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.04, 0.035, 12, 96]} />
        <meshStandardMaterial color="#c2a56c" metalness={0.92} roughness={0.22} />
      </mesh>
      <mesh rotation={[0.72, 0.28, 0.4]}>
        <torusGeometry args={[1.28, 0.022, 10, 96]} />
        <meshStandardMaterial color="#8c7449" metalness={0.88} roughness={0.3} />
      </mesh>
      {plates.map((plate, index) => (
        <mesh key={index} position={[Math.cos(plate.angle) * plate.radius, plate.y, Math.sin(plate.angle) * plate.radius]} rotation={[plate.angle * 0.18, -plate.angle, plate.angle * 0.08]}>
          <boxGeometry args={[0.42, 0.16, 0.055]} />
          <meshStandardMaterial color={index % 4 === 0 ? '#526bea' : '#b79a64'} metalness={0.82} roughness={0.28} />
        </mesh>
      ))}
      {Array.from({ length: 8 }, (_, index) => (
        <mesh key={`filament-${index}`} rotation={[0, (index / 8) * Math.PI * 2, 0.55]}>
          <torusGeometry args={[1.72 + (index % 2) * 0.12, 0.008, 6, 72, Math.PI * 0.62]} />
          <meshBasicMaterial color="#647cf0" transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

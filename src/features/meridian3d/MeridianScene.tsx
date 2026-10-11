import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import { useEffect, useState } from 'react';
import { MeridianArtifact } from './MeridianArtifact';
import { SceneFallback } from './SceneFallback';

export default function MeridianScene() {
  const [dpr, setDpr] = useState(1.25);
  const [available, setAvailable] = useState(true);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const lost = () => setAvailable(false);
    window.addEventListener('webglcontextlost', lost);
    return () => window.removeEventListener('webglcontextlost', lost);
  }, []);

  if (reduced || !available) return <SceneFallback />;
  return (
    <div className="meridian-scene" aria-hidden="true">
      <Canvas dpr={[1, dpr]} camera={{ position: [0, 0.2, 5.2], fov: 38 }} fallback={<SceneFallback />} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
        <ambientLight intensity={0.48} />
        <directionalLight position={[4, 5, 4]} intensity={2.1} color="#f6dfad" />
        <pointLight position={[-3, -1, 2]} intensity={18} color="#405bd6" distance={7} />
        <PerformanceMonitor bounds={(refreshRate) => refreshRate > 90 ? [50, 90] : [42, 60]} flipflops={3} onIncline={() => setDpr(1.6)} onDecline={() => setDpr(1)} onFallback={() => setDpr(1)}>
          <MeridianArtifact />
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}

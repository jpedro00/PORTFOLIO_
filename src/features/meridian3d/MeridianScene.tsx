import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import { useEffect, useState } from 'react';
import { MeridianArtifact } from './MeridianArtifact';
import { SceneFallback } from './SceneFallback';
import { shouldRenderScene } from './sceneState';

function useMedia(query: string) {
  const [matches, setMatches] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const media = matchMedia(query);
    const update = () => setMatches(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export default function MeridianScene() {
  const [dpr, setDpr] = useState(1.25);
  const [available, setAvailable] = useState(true);
  const reducedMotion = useMedia('(prefers-reduced-motion: reduce)');
  const coarsePointer = useMedia('(pointer: coarse)');

  if (!available || !shouldRenderScene({ reducedMotion, coarsePointer })) return <SceneFallback />;
  return (
    <div className="meridian-scene" aria-hidden="true">
      <Canvas
        dpr={[1, dpr]}
        camera={{ position: [0, 0.2, 5.2], fov: 38 }}
        fallback={<SceneFallback />}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const onLost = (event: Event) => { event.preventDefault(); setAvailable(false); };
          canvas.addEventListener('webglcontextlost', onLost, { once: true });
        }}
      >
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

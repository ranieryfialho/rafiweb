import { Canvas } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import { Avatar } from './avatar';
import { School } from './island';
import { Blocks, Land, type Block } from './parts';

const TREES: Block[] = [[-6, 0, -4.5, 1.9, 3.6, 1.9, '#1f7a5c'], [-4.4, 0, -6, 2, 4.4, 2, '#17654d'], [4.6, 0, -7, 2, 4.2, 2, '#1f7a5c'], [6.4, 0, -5.5, 1.9, 3.4, 1.9, '#2f9468'], [-7.6, 0, -6.5, 2, 3.8, 2, '#2f9468']];

/** Fica sobre a imagem parada, que vale quando não há WebGL ou quando se pede menos movimento. */
export default function AvatarScene() {
  const box = useRef<HTMLDivElement>(null);
  const aim = useRef({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !document.createElement('canvas').getContext('webgl2')) return;
    setReady(true);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(box.current!);
    const onMove = (event: PointerEvent) => {
      const { left, top, width, height } = box.current!.getBoundingClientRect();
      const towards = (at: number, size: number) => Math.max(-1, Math.min(1, at / size));
      aim.current = { x: towards(event.clientX - left - width / 2, width), y: towards(event.clientY - top - height * 0.4, height) };
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div ref={box} aria-hidden="true" className="absolute inset-0" style={ready ? { background: 'linear-gradient(#123044, #1d5266 60%)' } : undefined}>
      {ready && (
        <Canvas shadows="percentage" dpr={[1, 1.75]} camera={{ fov: 24, near: 0.5, far: 60, position: [0.3, -0.05, 9.4] }} onCreated={({ camera }) => camera.lookAt(0.3, -0.28, 0)} frameloop={visible ? 'always' : 'never'}>
          <fog attach="fog" args={['#1d5266', 12, 26]} />
          <hemisphereLight args={['#a9d3ff', '#8a7568', 1.6]} />
          <directionalLight position={[-4, 5, 7]} intensity={2.4} color="#fff0de" castShadow shadow-mapSize={[1024, 1024]} shadow-normalBias={0.04} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8} />
          <directionalLight position={[6, 3, -5]} intensity={0.8} color="#ff9d6b" />
          <Avatar aim={aim} />
          <group position={[0, -2.6, 0]}>
            <Land radius={13} seed={2} from={-0.6} to={0} color="#3f9b72" z={-9} />
            <group position={[3.1, 0, -5.4]} rotation-y={-0.25} scale={2.5}><School /></group>
            <Blocks shape="cone" items={TREES} />
          </group>
        </Canvas>
      )}
    </div>
  );
}

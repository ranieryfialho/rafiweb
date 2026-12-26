import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Island, PLACES } from './island';

// Paradas da câmera, na mesma ordem dos cartões da página.
const STOPS = [
  { place: 'medguia', height: 0.75, offset: [2.6, 2.6, 7.2] },
  { place: 'sol-planet', height: 0.6, offset: [2.6, 2.4, 5.6] },
  { place: 'agreste-bi', height: 0.75, offset: [3, 3.1, 6] },
  { place: 'status-monitor', height: 1.25, offset: [2.4, 1.8, 7] },
  { place: 'concord', height: 1.85, offset: [4.6, 1.9, 7.4] },
  { place: 'oficina', height: 0.65, offset: [-0.6, 2.7, 5.2] },
] as const;
const LENGTH = STOPS.length + 0.35; // folga para a última parada respirar
const PIN_HEIGHT: Record<string, number> = { medguia: 2.6, 'sol-planet': 1.55, 'agreste-bi': 2.7, 'status-monitor': 3.1, concord: 3.5, oficina: 1.9, sobre: 1.3 };

const target = (i: number) => new THREE.Vector3(...PLACES[STOPS[i].place]).setY(PLACES[STOPS[i].place][1] + STOPS[i].height);

interface Dom { section: HTMLElement; cards: HTMLElement[]; pins: HTMLElement[]; intro: HTMLElement[] }

function Rig({ travel, still, dom }: { travel: { current: number }; still: boolean; dom: Dom }) {
  const { camera, size, pointer } = useThree();
  const current = useRef(0);
  const look = useRef(new THREE.Vector2());
  const v = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3(), at: new THREE.Vector3(), pin: new THREE.Vector3() }), []);
  const views = useMemo(() => {
    const aspect = size.width / size.height;
    const wide = size.width >= 1024;
    const far = wide ? Math.max(25, 25 / aspect) : Math.max(25, 34 / aspect);
    const near = wide ? 1 : Math.max(1, 0.95 / aspect);
    const home = { at: new THREE.Vector3(wide ? 0 : 0.9, 0.6, 0.4), from: new THREE.Vector3(0.12, 0.46, 0.9).normalize().multiplyScalar(far), x: 0, y: wide ? -0.115 : -0.03 };
    return [home, ...STOPS.map((stop, i) => ({
      at: target(i), from: new THREE.Vector3(...stop.offset).multiplyScalar(near), x: wide ? -0.23 : 0, y: wide ? -0.02 : 0.17,
    }))];
  }, [size]);

  const halves = useMemo(() => dom.pins.map((pin) => pin.offsetWidth / 2), [dom, size]);

  useFrame((_, delta) => {
    const cam = camera as THREE.PerspectiveCamera;
    current.current += (travel.current - current.current) * (still ? 1 : 1 - Math.exp(-delta * 5));
    if (!still) look.current.lerp(pointer, 1 - Math.exp(-delta * 3));
    const p = Math.min(STOPS.length, current.current);
    const i = Math.min(STOPS.length - 1, Math.floor(p));
    const k = THREE.MathUtils.smootherstep(p - i, 0.18, 0.82);
    const [from, to] = [views[i], views[i + 1]];
    v.at.lerpVectors(from.at, to.at, k);
    v.a.copy(from.from).add(from.at);
    v.b.copy(to.from).add(to.at);
    cam.position.lerpVectors(v.a, v.b, k);
    // Entre dois projetos a câmera sobe um pouco, como um voo.
    if (i > 0) cam.position.y += Math.sin(Math.PI * k) * 2;
    const sway = cam.position.distanceTo(v.at) * 0.05;
    cam.position.x += look.current.x * sway;
    cam.position.y += look.current.y * sway * 0.5;
    cam.lookAt(v.at);
    const x = THREE.MathUtils.lerp(from.x, to.x, k) * size.width;
    const y = THREE.MathUtils.lerp(from.y, to.y, k) * size.height;
    cam.setViewOffset(size.width, size.height, x, y, size.width, size.height);
    cam.updateMatrixWorld();
    dom.pins.forEach((pin, n) => {
      const place = pin.dataset.pin!;
      v.pin.set(...PLACES[place]);
      v.pin.y += PIN_HEIGHT[place];
      v.pin.project(cam);
      // A placa não passa da borda da tela.
      const half = halves[n] + 6;
      const left = THREE.MathUtils.clamp(((v.pin.x + 1) / 2) * size.width, half, size.width - half);
      pin.style.transform = `translate(${left}px, ${((1 - v.pin.y) / 2) * size.height}px) translate(-50%, -100%)`;
    });
  });
  return null;
}

export default function HeroScene() {
  const travel = useRef(0);
  const events = useRef<HTMLElement | null>(null);
  const [dom, setDom] = useState<Dom | null>(null);
  const [still, setStill] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const section = document.querySelector<HTMLElement>('[data-hero]')!;
    const all = (name: string) => [...section.querySelectorAll<HTMLElement>(`[data-${name}]`)];
    const parts: Dom = { section, cards: all('stop'), pins: all('pin'), intro: all('intro') };
    if (!document.createElement('canvas').getContext('webgl2')) { section.dataset.flat = ''; return; }
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    events.current = section;
    setStill(calm);
    setDom(parts);

    const show = (element: HTMLElement, opacity: number) => {
      const o = Math.min(1, Math.max(0, opacity));
      element.style.opacity = String(o);
      element.style.visibility = o > 0.02 ? 'visible' : 'hidden';
    };
    const range = () => section.offsetHeight - window.innerHeight;
    const onScroll = () => {
      const p = calm ? 0 : Math.min(1, Math.max(0, -section.getBoundingClientRect().top / Math.max(1, range())));
      travel.current = p * LENGTH;
      const at = Math.min(STOPS.length, travel.current);
      [...parts.intro, ...parts.pins].forEach((element) => show(element, 1 - at * 4));
      parts.cards.forEach((card, i) => show(card, 1.7 - Math.abs(at - i - 1) * 5));
    };
    const onPin = (event: Event) => {
      const i = STOPS.findIndex((stop) => stop.place === (event.currentTarget as HTMLElement).dataset.pin);
      if (calm || i < 0) return; // sem animação, o marcador abre a página do case
      event.preventDefault();
      window.scrollTo({ top: section.offsetTop + (range() * (i + 1)) / LENGTH, behavior: 'smooth' });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    parts.pins.forEach((pin) => pin.addEventListener('click', onPin));
    // Fora da tela a cena para de renderizar.
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(section);
    return () => {
      window.removeEventListener('scroll', onScroll);
      parts.pins.forEach((pin) => pin.removeEventListener('click', onPin));
      observer.disconnect();
    };
  }, []);

  if (!dom) return null;
  return (
    <Canvas
      aria-hidden="true"
      shadows="percentage"
      dpr={[1, 1.75]}
      camera={{ fov: 30, near: 0.5, far: 120 }}
      eventSource={events as React.RefObject<HTMLElement>}
      eventPrefix="client"
      frameloop={!visible ? 'never' : still ? 'demand' : 'always'}
    >
      <hemisphereLight args={['#a9d3ff', '#2b4a4a', 1.5]} />
      <directionalLight
        position={[-7, 11, 7]}
        intensity={2.3}
        color="#dbe6ff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={11}
        shadow-camera-bottom={-11}
        shadow-normalBias={0.04}
      />
      <directionalLight position={[8, 4, -6]} intensity={1.1} color="#ff9d6b" />
      <Island still={still} />
      <Rig travel={travel} still={still} dom={dom} />
    </Canvas>
  );
}

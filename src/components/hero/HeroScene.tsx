import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Island, PLACES } from './island';

// Paradas da câmera, na mesma ordem dos cartões da página.
const STOPS = [
  { place: 'medguia', height: 0.75, offset: [2.6, 2.6, 7.2] },
  { place: 'sol-planet', height: 0.6, offset: [2.6, 2.4, 5.6] },
  { place: 'jaleco-empreendedor', height: 0.95, offset: [1.2, 1.9, 6.6] },
  { place: 'agreste-bi', height: 0.75, offset: [3, 3.1, 6] },
  { place: 'status-monitor', height: 1.25, offset: [2.4, 1.8, 7] },
  { place: 'concord', height: 1.85, offset: [4.6, 1.9, 7.4] },
  { place: 'blueprint', height: 0.85, offset: [-1.4, 2.8, 7] },
  { place: 'oficina', height: 0.65, offset: [-0.6, 2.7, 5.2] },
  { place: 'sobre', height: 0.6, offset: [1.2, 1.7, 5.2] },
] as const;
const LENGTH = STOPS.length + 0.35; // folga para a última parada respirar
const PIN_HEIGHT: Record<string, number> = { medguia: 2.6, 'sol-planet': 1.55, 'jaleco-empreendedor': 2, 'agreste-bi': 2.1, 'status-monitor': 3.1, concord: 3.5, blueprint: 1.85, oficina: 1.9, sobre: 1.3 };

const target = (i: number) => new THREE.Vector3(...PLACES[STOPS[i].place]).setY(PLACES[STOPS[i].place][1] + STOPS[i].height);

const FLIGHT = 1.5; // segundos do voo direto de um clique
/** Voo direto: a página já pulou para o destino e a câmera sai de onde estava. */
interface Flight { t: number; start: boolean; paint: () => void; land: () => void }

interface Dom { section: HTMLElement; cards: HTMLElement[]; pins: HTMLElement[]; intro: HTMLElement[] }

function Rig({ travel, flight, still, dom }: { travel: { current: number }; flight: { current: Flight }; still: boolean; dom: Dom }) {
  const { camera, size, pointer } = useThree();
  const current = useRef(0);
  const look = useRef(new THREE.Vector2());
  const v = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3(), at: new THREE.Vector3(), pin: new THREE.Vector3() }), []);
  const views = useMemo(() => {
    const aspect = size.width / size.height;
    const wide = size.width >= 1024;
    const far = wide ? Math.max(25, 25 / aspect) : Math.max(25, 34 / aspect);
    const near = wide ? 1 : Math.max(1, 0.95 / aspect);
    const home = { at: new THREE.Vector3(wide ? 0 : 0.4, 0.6, 0.4), from: new THREE.Vector3(0.12, 0.46, 0.9).normalize().multiplyScalar(far), x: 0, y: wide ? -0.115 : -0.03 };
    return [home, ...STOPS.map((stop, i) => ({
      at: target(i), from: new THREE.Vector3(...stop.offset).multiplyScalar(near), x: wide ? -0.23 : 0, y: wide ? -0.02 : 0.17,
    }))];
  }, [size]);

  const from = useRef({ pos: new THREE.Vector3(), at: new THREE.Vector3(), x: 0, y: 0 });
  const last = useRef({ pos: new THREE.Vector3(), at: new THREE.Vector3(), x: 0, y: 0 });

  const halves = useMemo(() => dom.pins.map((pin) => pin.offsetWidth / 2), [dom, size]);

  useFrame((_, delta) => {
    const cam = camera as THREE.PerspectiveCamera;
    const fly = flight.current;
    if (fly.start) {
      fly.start = false;
      current.current = travel.current;
      const { pos, at, x, y } = last.current;
      from.current.pos.copy(pos);
      from.current.at.copy(at);
      from.current.x = x;
      from.current.y = y;
    }
    current.current += (travel.current - current.current) * (still ? 1 : 1 - Math.exp(-delta * 5));
    if (!still) look.current.lerp(pointer, 1 - Math.exp(-delta * 3));
    const p = Math.min(STOPS.length, current.current);
    const i = Math.min(STOPS.length - 1, Math.floor(p));
    const k = THREE.MathUtils.smootherstep(p - i, 0.18, 0.82);
    const [a, b] = [views[i], views[i + 1]];
    v.at.lerpVectors(a.at, b.at, k);
    v.a.copy(a.from).add(a.at);
    v.b.copy(b.from).add(b.at);
    cam.position.lerpVectors(v.a, v.b, k);
    // Entre dois projetos a câmera sobe um pouco, como um voo.
    if (i > 0) cam.position.y += Math.sin(Math.PI * k) * 2;
    let x = THREE.MathUtils.lerp(views[i].x, views[i + 1].x, k);
    let y = THREE.MathUtils.lerp(views[i].y, views[i + 1].y, k);
    if (fly.t < 1) {
      fly.t = Math.min(1, fly.t + Math.min(delta, 0.05) / FLIGHT);
      const e = THREE.MathUtils.smootherstep(fly.t, 0, 1);
      cam.position.lerpVectors(from.current.pos, cam.position, e);
      v.at.lerpVectors(from.current.at, v.at, e);
      x = THREE.MathUtils.lerp(from.current.x, x, e);
      y = THREE.MathUtils.lerp(from.current.y, y, e);
      fly.paint();
      if (fly.t === 1) fly.land();
    }
    last.current.pos.copy(cam.position);
    last.current.at.copy(v.at);
    last.current.x = x;
    last.current.y = y;
    const sway = cam.position.distanceTo(v.at) * 0.05;
    cam.position.x += look.current.x * sway;
    cam.position.y += look.current.y * sway * 0.5;
    cam.lookAt(v.at);
    cam.setViewOffset(size.width, size.height, x * size.width, y * size.height, size.width, size.height);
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
  const flight = useRef<Flight>({ t: 1, start: false, paint: () => {}, land: () => {} });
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
      paint();
    };
    // No voo direto, o que sai some no começo e o que entra aparece na chegada.
    const before = new Map<HTMLElement, number>();
    const paint = () => {
      const at = Math.min(STOPS.length, travel.current);
      const { t } = flight.current;
      const place = (element: HTMLElement, value: number) => {
        const goal = Math.min(1, Math.max(0, value));
        const start = before.get(element) ?? goal;
        show(element, t < 1 ? start + (goal - start) * (goal > start ? THREE.MathUtils.smoothstep(t, 0.65, 1) : THREE.MathUtils.smoothstep(t, 0, 0.25)) : goal);
      };
      [...parts.intro, ...parts.pins].forEach((element) => place(element, 1 - at * 4));
      parts.cards.forEach((card, i) => place(card, 1.7 - Math.abs(at - i - 1) * 5));
    };
    const flyTo = (stop: number, focus: HTMLElement | null) => {
      [...parts.intro, ...parts.pins, ...parts.cards].forEach((element) => before.set(element, Number(element.style.opacity)));
      flight.current = { t: 0, start: true, paint, land: () => focus?.focus({ preventScroll: true }) };
      window.dispatchEvent(new CustomEvent('jump', { detail: Math.round(section.offsetTop + (range() * stop) / LENGTH) }));
      onScroll();
    };
    const onPin = (event: Event) => {
      const { pin, fly } = (event.currentTarget as HTMLElement).dataset;
      const i = STOPS.findIndex((stop) => stop.place === (pin ?? fly));
      if (calm || i < 0) return; // sem animação, o marcador abre a página do case
      event.preventDefault();
      event.stopPropagation(); // o Lenis também ouve cliques em âncoras
      // Pelo teclado, o foco acompanha a câmera.
      flyTo(i + 1, (event as MouseEvent).detail === 0 ? parts.cards[i].querySelector('a') : null);
    };
    const onHome = (event: Event) => flyTo(0, (event as MouseEvent).detail === 0 ? parts.pins[0] : null);
    const flyers = [...parts.pins, ...all('fly')];
    const homes = [...section.querySelectorAll('[data-home]')];
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    flyers.forEach((pin) => pin.addEventListener('click', onPin));
    homes.forEach((button) => button.addEventListener('click', onHome));
    // Fora da tela a cena para de renderizar.
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(section);
    return () => {
      window.removeEventListener('scroll', onScroll);
      flyers.forEach((pin) => pin.removeEventListener('click', onPin));
      homes.forEach((button) => button.removeEventListener('click', onHome));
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
      <Rig travel={travel} flight={flight} still={still} dom={dom} />
    </Canvas>
  );
}

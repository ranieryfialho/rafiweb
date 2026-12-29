// A ilha dos projetos: cada construção é um case real.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Beams, Blocks, Drum, Gable, Land, Path, Pulses, coast, random, type Beam, type Block, type V3 } from './parts';

export const PLACES: Record<string, V3> = {
  medguia: [0, 0.85, -1.5],
  'sol-planet': [4.3, 0.45, 1.7],
  'jaleco-empreendedor': [8.3, 0.5, 3.4],
  'agreste-bi': [-4.4, 0.45, 1.5],
  'status-monitor': [7.9, 0.5, -4.5],
  concord: [-4, 0.45, -3.4],
  blueprint: [-8.4, 0.5, -3.5],
  oficina: [4, 0.45, -2.6],
  sobre: [2.3, 0.45, 5],
};

const WARM = '#ffc978';
const TEAL = '#3fe0c5';

function Clinic() {
  const { solid, light } = useMemo(() => {
    const solid: Block[] = [
      [0, 0, 0, 3.3, 0.08, 1.9, '#c9c3b4'],
      [0.35, 0.08, -0.1, 1.9, 1.5, 1.1, '#f3eee2'],
      [0.35, 1.58, -0.1, 2, 0.08, 1.2, '#1c7f78'],
      [-1.05, 0.08, 0, 1.1, 0.8, 1.2, '#e6dfcf'],
      [-1.05, 0.88, 0, 1.2, 0.07, 1.3, '#1c7f78'],
      [0.35, 0.5, 0.62, 0.9, 0.06, 0.42, '#1c7f78'],
      [-0.03, 0.08, 0.76, 0.05, 0.44, 0.05, '#f3eee2'], [0.73, 0.08, 0.76, 0.05, 0.44, 0.05, '#f3eee2'],
      [-0.25, 1.66, -0.3, 0.34, 0.2, 0.4, '#a9b3b3'],
      [0.95, 1.66, -0.1, 0.62, 0.72, 0.16, '#1c7f78'],
    ];
    const light: Block[] = [
      [0.35, 0.08, 0.46, 0.6, 0.4, 0.02, WARM],
      [0.95, 1.92, -0.01, 0.4, 0.13, 0.03, TEAL], [0.95, 1.785, -0.01, 0.13, 0.4, 0.03, TEAL],
    ];
    for (const y of [0.68, 1.12]) {
      for (let i = 0; i < 5; i++) light.push([-0.37 + i * 0.36, y, 0.455, 0.2, 0.25, 0.02, (i + y * 100) % 4 < 1 ? '#5f7f8a' : WARM]);
      for (let i = 0; i < 2; i++) light.push([1.305, y, -0.35 + i * 0.45, 0.02, 0.25, 0.22, WARM]);
    }
    for (let i = 0; i < 3; i++) light.push([-1.4 + i * 0.35, 0.38, 0.605, 0.2, 0.25, 0.02, WARM]);
    return { solid, light };
  }, []);
  return (
    <group position={PLACES.medguia}>
      <Blocks items={solid} />
      <Blocks items={light} glow />
      <pointLight position={[0.35, 0.5, 1.1]} color={WARM} intensity={3} distance={3.5} />
      <pointLight position={[0.95, 2, 0.5]} color={TEAL} intensity={2.5} distance={3} />
    </group>
  );
}

const PITCH = Math.atan2(0.5, 0.6);
const CABLE: V3[] = [[0.76, 0.5, 0.1], [1.1, 0.5, 0.1], [1.25, 1.35, 0], [1.5, 1.2, -0.7], [1.7, 1.45, -1.5]];
const HOUSE: Block[] = [
  [0, 0, 0, 1.5, 0.78, 1.2, '#f1e3cc'],
  [0.35, 0, 0.61, 0.3, 0.52, 0.04, '#8a4b32'],
  [0.82, 0.32, 0.1, 0.12, 0.34, 0.26, '#dfe6e6'],
  [1.25, 0, 0, 0.07, 1.5, 0.07, '#5d4636'], [1.25, 1.32, 0, 0.42, 0.05, 0.05, '#5d4636'],
  [1.7, 0, -1.5, 0.07, 1.6, 0.07, '#5d4636'], [1.7, 1.42, -1.5, 0.42, 0.05, 0.05, '#5d4636'],
];
const HOUSE_LIGHT: Block[] = [
  [-0.4, 0.28, 0.605, 0.34, 0.3, 0.02, WARM], [-0.02, 0.28, 0.605, 0.2, 0.3, 0.02, WARM],
  [0.755, 0.28, 0.38, 0.02, 0.28, 0.24, WARM], [0.885, 0.5, 0.1, 0.02, 0.06, 0.12, '#7dff9b'],
];

function Panels({ columns, rows, ...props }: { columns: number; rows: number; position: V3; rotation: V3 }) {
  const items = useMemo(() => Array.from({ length: columns * rows }, (_, i): Block => {
    const x = ((i % columns) - (columns - 1) / 2) * 0.33;
    const z = (Math.floor(i / columns) - (rows - 1) / 2) * 0.4;
    return [x, 0, z, 0.31, 0.03, 0.38, i % 2 ? '#1f5fbf' : '#2a74d8'];
  }), [columns, rows]);
  return <group {...props}><Blocks items={items} /></group>;
}

function SolarHouse({ still }: { still: boolean }) {
  return (
    <group position={PLACES['sol-planet']} rotation={[0, 0.12, 0]}>
      <Blocks items={HOUSE} />
      <Blocks items={HOUSE_LIGHT} glow />
      <Gable width={1.5} depth={1.2} rise={0.5} y={0.78} wall="#f1e3cc" roof="#b5532f" />
      <Panels columns={4} rows={2} position={[0, 1.06, 0.37]} rotation={[PITCH, 0, 0]} />
      <Panels columns={3} rows={2} position={[-1.45, 0.42, 0.55]} rotation={[0.6, 0, 0]} />
      <Blocks items={[[-1.8, 0, 0.45, 0.06, 0.4, 0.06, '#7b8a8c'], [-1.1, 0, 0.45, 0.06, 0.4, 0.06, '#7b8a8c']]} />
      <Pulses points={CABLE} color="#8dffab" size={0.055} still={still} />
      <pointLight position={[-0.2, 0.5, 1.2]} color={WARM} intensity={2} distance={2.6} />
    </group>
  );
}

const GOLD = '#e0b050';
const NAVY = '#14284a';
const COAT = '#f7f6f1';
/** Os oito pilares do método crescem em volta do jaleco. */
const PILLARS = Array.from({ length: 8 }, (_, i) => {
  const a = 0.95 - (i / 7) * 4.6;
  return { x: Math.cos(a) * 1.08, z: Math.sin(a) * 1.08, h: 0.3 + i * 0.2 };
});
const COAT_BODY: Block[] = [
  [0, 0.72, 0, 0.66, 0.62, 0.3, COAT], [0, 0.34, 0, 0.76, 0.4, 0.36, COAT],
  // Camisa, gravata e a abertura da frente
  [0, 0.98, 0.145, 0.2, 0.37, 0.03, '#bcd3ee'], [0, 0.96, 0.165, 0.07, 0.36, 0.02, NAVY], [0, 0.34, 0.178, 0.02, 0.6, 0.02, '#b9bcc0'],
  // Bolsos
  [-0.21, 0.45, 0.18, 0.2, 0.18, 0.02, '#dcdedd'], [0.21, 0.45, 0.18, 0.2, 0.18, 0.02, '#dcdedd'], [0.2, 0.93, 0.15, 0.14, 0.13, 0.02, '#dcdedd'],
];
const COAT_PARTS: Beam[] = [
  [[-0.36, 1.27, 0], [-0.55, 0.6, 0.06], 0.2, COAT], [[0.36, 1.27, 0], [0.55, 0.6, 0.06], 0.2, COAT],
  // Lapelas
  [[-0.14, 1.36, 0.14], [-0.02, 0.9, 0.17], 0.08, '#e3e5e4'], [[0.14, 1.36, 0.14], [0.02, 0.9, 0.17], 0.08, '#e3e5e4'],
  [[0, 0, 0], [0, 1.5, 0], 0.06, GOLD], [[-0.22, 1.34, 0], [0, 1.5, 0], 0.04, GOLD], [[0.22, 1.34, 0], [0, 1.5, 0], 0.04, GOLD],
];
const SHARDS: Array<[position: V3, size: number]> = [[[-1.2, 1.5, 0.5], 0.2], [[1.15, 1.35, 0.35], 0.24], [[0.55, 2.05, -0.3], 0.17], [[-0.5, 2.1, 0.1], 0.21]];

/** Jaleco Empreendedor: o jaleco no centro, os pilares e os cacos de vidro da abertura do site. */
function CoatPlaza({ still }: { still: boolean }) {
  const shards = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (still) return;
    shards.current?.children.forEach((shard, i) => {
      shard.position.y = SHARDS[i][0][1] + Math.sin(clock.elapsedTime * 0.7 + i * 1.9) * 0.09;
      shard.rotation.y = Math.sin(clock.elapsedTime * 0.35 + i) * 0.7;
    });
  });
  const [x, , z] = PLACES['jaleco-empreendedor'];
  return (
    <>
      <Land radius={1.6} seed={7} from={-0.4} to={0.5} color="#8b8f8c" x={x} z={z} />
      <Beams items={[[[6, 0.42, 2.75], [7, 0.46, 3.03], 0.4, '#9a7350']]} />
      <group position={PLACES['jaleco-empreendedor']} rotation={[0, 0.1, 0]}>
        <Drum at={[0, 0, 0]} h={0.1} bottom={1.34} top={1.34} color={GOLD} sides={24} />
        <Drum at={[0, 0.02, 0]} h={0.12} bottom={1.28} top={1.28} color={NAVY} sides={24} />
        <Drum at={[0, 0.14, 0]} h={0.12} bottom={0.55} top={0.5} color={GOLD} sides={16} />
        {PILLARS.map((p) => (
          <group key={p.h} position={[p.x, 0.14, p.z]}>
            <Drum at={[0, 0, 0]} h={p.h} bottom={0.1} top={0.085} color={GOLD} sides={10} />
            <Blocks items={[[0, 0, 0, 0.26, 0.06, 0.26, COAT], [0, p.h, 0, 0.26, 0.06, 0.26, COAT]]} />
          </group>
        ))}
        <group position={[0, 0.2, 0]}>
          <Blocks items={COAT_BODY} />
          <Beams items={COAT_PARTS} />
        </group>
        <group ref={shards}>
          {SHARDS.map(([position, size], i) => (
            <group key={i} position={position} rotation={[0, Math.sin(i) * 0.7, i * 0.8]} scale={[size, size * 1.35, size]}>
              <mesh><circleGeometry args={[0.92, 5]} /><meshBasicMaterial color="#bcdcff" transparent opacity={0.28} side={THREE.DoubleSide} depthWrite={false} /></mesh>
              <mesh><ringGeometry args={[0.9, 1, 5]} /><meshBasicMaterial color="#ffdf9a" side={THREE.DoubleSide} toneMapped={false} /></mesh>
            </group>
          ))}
        </group>
        <pointLight position={[0.3, 1.5, 1.4]} color="#ffe2ad" intensity={4} distance={3.5} />
      </group>
    </>
  );
}

const GRANITE = ['#d6ccc4', '#c7bbb3', '#b8aca6', '#cdbfb5', '#ded5cd'];

function Quarry({ still }: { still: boolean }) {
  const jib = useRef<THREE.Group>(null);
  const items = useMemo(() => {
    const next = random(17);
    const list: Block[] = [[0, 0, 0, 3.1, 0.05, 2.9, '#a99d95']];
    const wall = (x: number, z: number, levels: number) => {
      for (let l = 0; l < levels; l++) list.push([x + (next() - 0.5) * 0.05, l * 0.34, z + (next() - 0.5) * 0.05, 0.47, 0.33, 0.47, GRANITE[Math.floor(next() * 5)]]);
    };
    // Bancadas em degraus, como numa pedreira de blocos.
    for (let i = 0; i < 6; i++) { wall(-1.3 + i * 0.48, -1.3, 6 - Math.floor(i / 2)); wall(-1.3 + i * 0.48, -0.82, 4 - Math.floor(i / 2)); }
    for (let i = 0; i < 4; i++) { wall(-1.3, -0.34 + i * 0.48, 4 - i); if (i < 3) wall(-0.82, -0.34 + i * 0.48, 2 - Math.floor(i / 2)); }
    // Blocos cortados, prontos para carregar.
    for (const [x, y, z] of [[0.75, 0, 1.05], [1.25, 0, 1.05], [1, 0.31, 1.05], [0.2, 0, 1.15]]) list.push([x, y + 0.05, z, 0.46, 0.3, 0.34, GRANITE[Math.floor(next() * 5)]]);
    list.push([1.05, 0, -0.1, 0.4, 0.14, 0.4, '#4d5358'], [1.05, 0.14, -0.1, 0.13, 2.3, 0.13, '#f0a02c']);
    // Caminhão
    list.push([-0.35, 0.12, 1.15, 0.7, 0.08, 0.32, '#4d5358'], [-0.82, 0.12, 1.15, 0.24, 0.34, 0.32, '#e4572e'], [-0.3, 0.2, 1.15, 0.4, 0.24, 0.26, GRANITE[4]]);
    for (const x of [-0.82, -0.45, -0.1]) for (const z of [0.99, 1.31]) list.push([x, 0.04, z, 0.14, 0.14, 0.05, '#20262a']);
    return list;
  }, []);
  useFrame(({ clock }) => { if (!still && jib.current) jib.current.rotation.y = 0.5 + Math.sin(clock.elapsedTime * 0.3) * 0.7; });
  return (
    <group position={PLACES['agreste-bi']} rotation={[0, 0.2, 0]}>
      <Blocks items={items} />
      <group ref={jib} position={[1.05, 2.36, -0.1]} rotation={[0, 0.5, 0]}>
        <Blocks items={[[-0.55, 0, 0, 2, 0.09, 0.1, '#f0a02c'], [0.4, -0.12, 0, 0.26, 0.22, 0.22, '#4d5358'], [-1.35, -0.95, 0, 0.02, 0.95, 0.02, '#20262a'], [-1.35, -1.25, 0, 0.44, 0.3, 0.32, GRANITE[0]]]} />
        <Blocks glow items={[[-1.52, 0.09, 0, 0.07, 0.07, 0.07, '#ff5a4a']]} />
      </group>
      <Blocks glow items={[[-0.55, 1.42, -0.55, 0.12, 0.09, 0.06, '#fff0c9'], [1.05, 1.7, 0, 0.12, 0.09, 0.06, '#fff0c9']]} />
      <pointLight position={[0.3, 1.7, 0.5]} color="#ffe2ad" intensity={5} distance={4} />
    </group>
  );
}

const RED = '#e4572e';
const CREAM = '#f3eee2';
/** Uma luz para cada um dos 13 sites monitorados. */
const SITES: Block[] = Array.from({ length: 13 }, (_, i) => {
  const a = (i / 13) * Math.PI * 2;
  return [Math.cos(a) * 1.02, 0, Math.sin(a) * 1.02, 0.1, 0.1, 0.1, '#7dff9b'];
});

function Lighthouse({ still }: { still: boolean }) {
  const beam = useRef<THREE.Group>(null);
  // O facho nasce claro na lanterna e some na ponta.
  const ray = useMemo(() => {
    const g = new THREE.ConeGeometry(0.6, 4.4, 20, 1, true);
    const y = g.getAttribute('position');
    const colors = Array.from({ length: y.count }, (_, i) => (y.getY(i) > 0 ? [1, 0.92, 0.65] : [0, 0, 0])).flat();
    return g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  }, []);
  useFrame(({ clock }) => { if (!still && beam.current) beam.current.rotation.y = clock.elapsedTime * 0.5; });
  return (
    <>
      <Land radius={1.5} seed={2} from={-0.4} to={0.5} color="#8b8f8c" x={PLACES['status-monitor'][0]} z={PLACES['status-monitor'][2]} />
      <Beams items={[[[5.7, 0.42, -3.3], [7, 0.48, -4], 0.4, '#9a7350']]} />
      <group position={PLACES['status-monitor']}>
        {[0, 1, 2, 3].map((i) => <Drum key={i} at={[0, i * 0.55, 0]} h={0.55} bottom={0.5 - i * 0.055} top={0.445 - i * 0.055} color={i % 2 ? RED : CREAM} />)}
        <Drum at={[0, 2.2, 0]} h={0.08} bottom={0.42} top={0.42} color="#2c3a40" />
        <Drum at={[0, 2.28, 0]} h={0.36} bottom={0.2} top={0.2} color="#fff0b8" sides={8} glow />
        <Drum at={[0, 2.64, 0]} h={0.26} bottom={0.33} top={0.02} color={RED} />
        <Blocks items={[[-0.62, 0, 0.25, 0.55, 0.4, 0.5, CREAM], [-0.62, 0.4, 0.25, 0.63, 0.08, 0.58, RED], [0, 0, 0.47, 0.22, 0.36, 0.08, '#8a4b32']]} />
        <Blocks items={[[0, 0.95, 0.43, 0.13, 0.18, 0.04, WARM], [0, 1.6, 0.36, 0.13, 0.18, 0.04, WARM], [-0.62, 0.12, 0.51, 0.18, 0.16, 0.02, WARM], ...SITES]} glow />
        <group ref={beam} position={[0, 2.46, 0]} rotation={[0, 0.7, 0]}>
          {[1, -1].map((side) => (
            <mesh key={side} position={[side * 2.3, 0, 0]} rotation={[0, 0, side * Math.PI / 2]}>
              <primitive object={ray} attach="geometry" />
              <meshBasicMaterial vertexColors transparent opacity={0.4} depthWrite={false} side={THREE.DoubleSide} blending={THREE.CustomBlending} blendSrc={THREE.SrcAlphaFactor} blendDst={THREE.OneFactor} blendSrcAlpha={THREE.ZeroFactor} blendDstAlpha={THREE.OneFactor} />
            </mesh>
          ))}
        </group>
      </group>
    </>
  );
}

const VIOLET = '#9d8cff';
const LATTICE: Beam[] = (() => {
  const list: Beam[] = [];
  const corner = (level: number, i: number): V3 => {
    const r = 0.62 - level * 0.09;
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    return [Math.cos(a) * r, level * 0.52, Math.sin(a) * r];
  };
  for (let level = 0; level < 6; level++) {
    for (let i = 0; i < 4; i++) {
      const color = level % 2 ? CREAM : RED;
      list.push([corner(level, i), corner(level + 1, i), 0.07, color]);
      list.push([corner(level, i), corner(level + 1, (i + 1) % 4), 0.035, color]);
      list.push([corner(level + 1, i), corner(level + 1, (i + 1) % 4), 0.045, color]);
    }
  }
  list.push([[0, 3.1, 0], [0, 3.75, 0], 0.05, CREAM]);
  return list;
})();

function RadioTower({ still }: { still: boolean }) {
  const waves = useRef<THREE.Group>(null);
  const place = (t: number) => waves.current?.children.forEach((ring, i) => {
    const p = (t * 0.3 + i / 3) % 1;
    ring.scale.setScalar(0.25 + p * 1.5);
    ((ring as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - p);
  });
  useFrame(({ clock }) => place(still ? 0.6 : clock.elapsedTime));
  return (
    <group position={PLACES.concord} scale={0.88}>
      <Beams items={LATTICE} />
      <Blocks items={[[1, 0, 0.35, 0.95, 0.55, 0.75, CREAM], [1, 0.55, 0.35, 1.05, 0.08, 0.85, '#5b4bd6'], [0.8, 0, 0.74, 0.22, 0.4, 0.03, '#5b4bd6'], [1.2, 0.63, 0.3, 0.3, 0.12, 0.3, '#a9b3b3']]} />
      <Blocks items={[[1.18, 0.22, 0.735, 0.26, 0.2, 0.02, WARM], [0, 3.72, 0, 0.13, 0.13, 0.13, VIOLET]]} glow />
      <group ref={waves} position={[0, 3.78, 0]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation-x={Math.PI / 2 - 0.25}><torusGeometry args={[1, 0.02, 6, 48]} /><meshBasicMaterial color={VIOLET} transparent toneMapped={false} depthWrite={false} /></mesh>
        ))}
      </group>
    </group>
  );
}

const LINE = '#a9dcff';
/** Planta baixa: a folha azul, a malha e as paredes marcadas. */
const PLAN: Block[] = [
  ...Array.from({ length: 9 }, (_, i): Block => [-1 + i * 0.25, 0.07, 0, 0.012, 0.006, 1.7, '#4f8fdc']),
  ...Array.from({ length: 7 }, (_, i): Block => [0, 0.07, -0.75 + i * 0.25, 2.2, 0.006, 0.012, '#4f8fdc']),
];
/** Contorno da casa que ainda vai ser construída. */
const OUTLINE: Beam[] = (() => {
  const [w, d, h, top] = [0.66, 0.46, 0.98, 1.5];
  const base: V3[] = [[-w, 0.08, -d], [w, 0.08, -d], [w, 0.08, d], [-w, 0.08, d]];
  const eaves = base.map(([x, , z]): V3 => [x, h, z]);
  const ridge: V3[] = [[-w, top, 0], [w, top, 0]];
  const pairs: Array<[V3, V3]> = [[ridge[0], ridge[1]]];
  for (let i = 0; i < 4; i++) pairs.push([base[i], base[(i + 1) % 4]], [base[i], eaves[i]], [eaves[i], eaves[(i + 1) % 4]], [eaves[i], ridge[i === 0 || i === 3 ? 0 : 1]]);
  return pairs.map(([a, b]): Beam => [a, b, 0.028, LINE]);
})();
/** Cada bloco é uma skill: os de baixo já foram instalados. */
const MODULES = ['#3fe0c5', '#ffc978', '#9d8cff', '#8dffab', '#6fb7ff', '#f3eee2'];
const PLACED: Block[] = MODULES.map((color, i) => [-0.42 + (i % 3) * 0.42, 0.08, i < 3 ? -0.21 : 0.21, 0.4, 0.4, 0.4, color]);
const ARRIVING: Array<[number, number, string]> = [[-0.42, 0.21, '#6fb7ff'], [0, -0.21, '#3fe0c5'], [0.42, 0.21, '#ffc978']];

/** Blueprint: a casa sai da planta, bloco por bloco. */
function BuildSite({ still }: { still: boolean }) {
  const blocks = useRef<THREE.Group>(null);
  const place = (t: number) => blocks.current?.children.forEach((block, i) => {
    // Desce, encaixa, espera e some antes de recomeçar.
    const p = (t * 0.11 + 1 - i * 0.16) % 1;
    const drop = 1 - THREE.MathUtils.smootherstep(p, 0.05, 0.35);
    block.position.y = 0.68 + drop * 1.2;
    block.rotation.y = drop * 1.6;
    block.scale.setScalar(Math.max(0.001, THREE.MathUtils.smoothstep(p, 0, 0.08) * (1 - THREE.MathUtils.smoothstep(p, 0.92, 1))));
  });
  useFrame(({ clock }) => place(still ? 2.6 : clock.elapsedTime));
  const [x, , z] = PLACES.blueprint;
  return (
    <>
      <Land radius={1.6} seed={5} from={-0.4} to={0.5} color="#8b8f8c" x={x} z={z} />
      <Beams items={[[[-6, 0.42, -2.5], [-7.02, 0.46, -2.93], 0.4, '#9a7350']]} />
      <group position={PLACES.blueprint} rotation={[0, 0.12, 0]}>
        <Blocks items={[[0, 0, 0, 2.3, 0.07, 1.8, '#1f56b0'], ...PLACED]} />
        <Blocks items={PLAN} glow />
        <Beams items={OUTLINE} glow />
        {/* As pontas da folha ainda enroladas */}
        {[-1.17, 1.17].map((side) => <mesh key={side} position={[side, 0.1, 0]} rotation-x={Math.PI / 2} castShadow><cylinderGeometry args={[0.1, 0.1, 1.84, 12]} /><meshStandardMaterial color="#e8f1fb" roughness={0.8} /></mesh>)}
        <group ref={blocks}>
          {ARRIVING.map(([bx, bz, color]) => <mesh key={color} position={[bx, 0.68, bz]} castShadow><boxGeometry args={[0.4, 0.4, 0.4]} /><meshStandardMaterial color={color} roughness={0.7} /></mesh>)}
        </group>
        {/* A skill com alerta espera do lado de fora, até alguém aprovar */}
        <Blocks items={[[0.92, 0.07, 0.62, 0.26, 0.26, 0.26, RED, 0.5]]} />
        <pointLight position={[0, 1.2, 1.1]} color={LINE} intensity={4} distance={3.5} />
      </group>
    </>
  );
}

const BARS = ['#3fe0c5', '#ffc978', '#ff7a5a', '#8dffab', '#9d8cff'];

/** Os três projetos menores: AI Notch, Open BitDo e open-turzx. */
function Workshop({ still }: { still: boolean }) {
  const bars = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!still) bars.current?.children.forEach((bar, i) => { bar.scale.y = 0.35 + 0.65 * Math.abs(Math.sin(clock.elapsedTime * 0.9 + i * 1.3)); });
  });
  return (
    <group position={PLACES.oficina}>
      <Drum at={[0, 0, 0.15]} h={0.07} bottom={1.85} top={1.8} color="#c9b48e" sides={10} />
      {/* open-turzx: a telinha de sensores vira painel */}
      <group position={[1, 0.07, -0.35]} rotation={[0, -0.2, 0]}>
        <Blocks items={[[-0.4, 0, 0, 0.08, 0.7, 0.08, '#2c3a40'], [0.4, 0, 0, 0.08, 0.7, 0.08, '#2c3a40'], [0, 0.65, 0, 1.25, 0.82, 0.1, '#14212a']]} />
        <group ref={bars} position={[0, 0.74, 0.06]}>
          {BARS.map((color, i) => <mesh key={color} position={[-0.42 + i * 0.21, 0, 0]} scale={[1, 0.4 + ((i * 3) % 5) * 0.13, 1]}><boxGeometry args={[0.13, 1.1, 0.02]} /><meshBasicMaterial color={color} toneMapped={false} /></mesh>)}
        </group>
      </group>
      {/* AI Notch: a pílula preta da borda da tela vira cobertura */}
      <group position={[-1, 0.07, -0.3]} rotation={[0, 0.25, 0]}>
        <Blocks items={[[-0.42, 0, 0, 0.07, 1, 0.07, '#f3eee2'], [0.42, 0, 0, 0.07, 1, 0.07, '#f3eee2'], [0, 0.25, -0.05, 0.75, 0.06, 0.26, '#9a7350'], [0, 0, -0.05, 0.6, 0.25, 0.08, '#6b4a35']]} />
        <mesh position={[0, 1.14, 0]} rotation-z={Math.PI / 2} castShadow><capsuleGeometry args={[0.19, 0.95, 6, 14]} /><meshStandardMaterial color="#0a0d10" roughness={0.35} /></mesh>
        <Blocks glow items={[[-0.42, 1.08, 0.18, 0.12, 0.12, 0.03, '#3fe0c5'], ...[0.1, 0.18, 0.12, 0.2, 0.09].map((h, i): Block => [0.12 + i * 0.075, 1.14 - h / 2, 0.18, 0.04, h, 0.03, '#f3eee2'])]} />
      </group>
      {/* Open BitDo: um controle gigante no meio da praça */}
      <group position={[0.02, 0.5, 0.85]} rotation={[0.75, 0.1, 0]}>
        <Blocks items={[[0, 0, 0, 0.75, 0.16, 0.46, '#e9e4f5'], [-0.32, 0.16, -0.05, 0.22, 0.04, 0.07, '#2c3a40'], [-0.32, 0.16, -0.05, 0.07, 0.04, 0.22, '#2c3a40']]} />
        {[-0.4, 0.4].map((x) => <Drum key={x} at={[x, 0, 0.05]} h={0.16} bottom={0.29} top={0.29} color="#e9e4f5" sides={18} />)}
        {[-0.14, 0.14].map((x) => <Drum key={x} at={[x, 0.16, 0.13]} h={0.08} bottom={0.075} top={0.09} color="#2c3a40" />)}
        <Blocks glow items={[[0.36, 0.16, -0.14, 0.08, 0.04, 0.08, '#8dffab'], [0.36, 0.16, 0.06, 0.08, 0.04, 0.08, '#ff7a5a'], [0.26, 0.16, -0.04, 0.08, 0.04, 0.08, '#6fb7ff'], [0.46, 0.16, -0.04, 0.08, 0.04, 0.08, '#ffc978']]} />
      </group>
      <Blocks items={[[0.02, 0.05, 0.8, 0.5, 0.3, 0.3, '#8b8f8c']]} />
      <pointLight position={[0, 1.6, 1.3]} color="#ffe2ad" intensity={4} distance={4} />
    </group>
  );
}

/** A escola: os anos como educador. */
export function School() {
  return (
    <group>
      <Blocks items={[
        [0, 0, 0, 1.6, 0.62, 0.9, '#e9b44c'], [0, 0, 0.5, 0.5, 0.85, 0.3, '#f3eee2'], [0, 0, 0.66, 0.24, 0.42, 0.03, '#8a4b32'],
        [1.15, 0.12, 0.45, 0.72, 0.46, 0.05, '#24493c'], [0.85, 0, 0.45, 0.05, 0.6, 0.05, '#9a7350'], [1.45, 0, 0.45, 0.05, 0.6, 0.05, '#9a7350'],
        [-1.05, 0, 0.4, 0.05, 1.5, 0.05, '#f3eee2'], [-0.88, 1.24, 0.4, 0.32, 0.22, 0.02, '#e4572e'],
      ]} />
      <Gable width={1.6} depth={0.9} rise={0.36} y={0.62} wall="#e9b44c" roof="#2f5d8a" />
      <mesh position={[0, 1.02, 0.5]} rotation-y={Math.PI / 4} castShadow><coneGeometry args={[0.44, 0.36, 4]} /><meshStandardMaterial color="#2f5d8a" flatShading /></mesh>
      <Blocks glow items={[
        [-0.52, 0.2, 0.455, 0.2, 0.24, 0.02, WARM], [0.52, 0.2, 0.455, 0.2, 0.24, 0.02, WARM], [0, 0.56, 0.66, 0.16, 0.16, 0.02, WARM],
        [1.05, 0.42, 0.48, 0.34, 0.03, 0.01, '#f3eee2'], [1.12, 0.33, 0.48, 0.34, 0.03, 0.01, '#f3eee2'], [1.02, 0.24, 0.48, 0.22, 0.03, 0.01, '#f3eee2'],
      ]} />
    </group>
  );
}

const PATHS: Array<Array<[number, number]>> = [
  [[0.35, 7], [0, 5.6], [0.5, 3.6], [0.35, 1.7]],
  [[0.35, 3.8], [1.8, 3.6], [3.3, 3.3], [4.4, 2.7]],
  [[0.35, 4], [-1.2, 4.1], [-2.8, 3.8], [-3.7, 3.1]],
  [[5.75, 2.4], [6.1, 0.6], [5.6, -0.8], [4.6, -1.2]],
  [[-5.9, 0.4], [-6.1, -1], [-5.2, -2], [-4.2, -2.6]],
  [[0.1, 5.9], [0.9, 6.2], [1.7, 6.1], [2.2, 5.8]],
];
const LAMPS: Array<[number, number]> = [[0.8, 6.6], [-0.4, 3.4], [2.2, 4.05], [3.6, 3.7], [-2, 4.6], [0.9, 2.2], [6.5, 1.2], [-6.3, -0.2]];
/** Raio livre de árvores ao redor de cada lugar. */
const CLEAR: Record<string, number> = { medguia: 2.35, 'sol-planet': 2.35, 'jaleco-empreendedor': 2, 'agreste-bi': 2.35, 'status-monitor': 2, concord: 1.6, blueprint: 2, oficina: 2.6, sobre: 1.6 };

function Nature() {
  const { trunks, pines, rounds, rocks } = useMemo(() => {
    const next = random(91);
    const trunks: Block[] = [], pines: Block[] = [], rounds: Block[] = [], rocks: Block[] = [];
    const greens = ['#2f7d5b', '#3a8f63', '#276b56', '#4a9c62'];
    for (let i = 0; i < 700 && trunks.length < 120; i++) {
      const a = next() * Math.PI * 2;
      const r = Math.sqrt(next()) * 6.5;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      const busy = Object.entries(PLACES).some(([name, [px, , pz]]) => Math.hypot(x - px, z - pz) < CLEAR[name])
        || PATHS.some((path) => path.some(([px, pz], n) => {
          const [qx, qz] = path[Math.max(0, n - 1)];
          return Math.hypot(x - px, z - pz) < 0.75 || Math.hypot(x - (px + qx) / 2, z - (pz + qz) / 2) < 0.75;
        }))
        || (Math.abs(x - 0.7) < 1.7 && z > -1 && z < 2.6);
      if (busy) continue;
      const y = Math.hypot(x, z + 1.5) < 2.75 ? 0.8 : 0.42;
      const s = (z > 1.5 ? 0.55 : 0.85) + next() * 0.4;
      const c = greens[Math.floor(next() * 4)];
      trunks.push([x, y, z, 0.09 * s, 0.35 * s, 0.09 * s, '#6b4a35']);
      if (next() < 0.7) for (let k = 0; k < 3; k++) pines.push([x, y + (0.22 + k * 0.27) * s, z, (0.66 - k * 0.16) * s, 0.5 * s, (0.66 - k * 0.16) * s, c, next() * 3]);
      else rounds.push([x, y + 0.25 * s, z, 0.62 * s, 0.7 * s, 0.62 * s, c, next() * 3]);
    }
    for (let i = 0; i < 26; i++) {
      const a = next() * Math.PI * 2, r = 7.3 + next() * 0.9, s = 0.2 + next() * 0.4;
      rocks.push([Math.cos(a) * r, -0.1, Math.sin(a) * r, s, s * 0.8, s, '#6f7f86', next() * 3]);
    }
    return { trunks, pines, rounds, rocks };
  }, []);
  return (
    <>
      <Blocks items={trunks} />
      <Blocks items={pines} shape="cone" />
      <Blocks items={rounds} shape="ball" />
      <Blocks items={rocks} shape="ball" />
      <Blocks items={LAMPS.map(([x, z]): Block => [x, 0.45, z, 0.04, 0.5, 0.04, '#2c3a40'])} />
      <Blocks glow shape="ball" items={LAMPS.map(([x, z]): Block => [x, 0.93, z, 0.13, 0.13, 0.13, WARM])} />
      <pointLight position={[0.2, 1.2, 3.4]} color={WARM} intensity={4} distance={4} />
    </>
  );
}

function Sea({ still }: { still: boolean }) {
  const waves = useRef<THREE.Group>(null);
  const boat = useRef<THREE.Group>(null);
  const fade = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    const g = ctx.createRadialGradient(128, 128, 40, 128, 128, 128);
    g.addColorStop(0, '#fff');
    g.addColorStop(1, '#000');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(canvas);
  }, []);
  const foam = useMemo(() => {
    const shape = new THREE.Shape(coast(1.012, 1));
    shape.holes.push(new THREE.Path(coast(0.985, 1)));
    return new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2);
  }, []);
  useFrame(({ clock }) => {
    if (still) return;
    const t = clock.elapsedTime;
    waves.current?.children.forEach((ring, i) => {
      const p = (t * 0.09 + i / 3) % 1;
      ring.scale.setScalar(7.75 + p * 1.7);
      ((ring as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.42 * (1 - p) * Math.min(1, p * 6);
    });
    if (boat.current) {
      const a = 1.5 + Math.sin(t * 0.09) * 0.85;
      const way = Math.cos(t * 0.09);
      boat.current.position.set(Math.cos(a) * 10, Math.sin(t * 1.3) * 0.04, Math.sin(a) * 9.4);
      boat.current.rotation.y = -a - Math.PI / 2 + (1 - way / (Math.abs(way) + 0.08)) * (Math.PI / 2);
    }
  });
  return (
    <>
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <circleGeometry args={[20, 64]} />
        <meshStandardMaterial color="#17627a" roughness={0.35} metalness={0.1} transparent alphaMap={fade} />
      </mesh>
      <group ref={waves} position={[0, 0.02, 0]}>
        {[0, 1, 2].map((i) => <mesh key={i} geometry={foam} scale={7.9 + i * 0.5}><meshBasicMaterial color="#c8f4f2" transparent opacity={0.25} depthWrite={false} /></mesh>)}
      </group>
      <group ref={boat} position={[6, 0, 7.6]}>
        <Blocks items={[[0, 0, 0, 0.75, 0.16, 0.32, '#e4572e'], [-0.08, 0.16, 0, 0.32, 0.2, 0.24, '#f3eee2']]} />
        <Blocks glow items={[[-0.08, 0.36, 0, 0.07, 0.07, 0.07, WARM]]} />
      </group>
    </>
  );
}

const DOCK: Block[] = [[0.4, 0.14, 8.1, 0.55, 0.06, 1.9, '#9a7350'], ...[7.5, 8.2, 8.9].flatMap((z): Block[] => [[0.12, -0.2, z, 0.08, 0.5, 0.08, '#6b4a35'], [0.68, -0.2, z, 0.08, 0.5, 0.08, '#6b4a35']])];
const STAIRS: Block[] = [0, 1, 2].map((i): Block => [0.35, 0.42, 1.72 - i * 0.2, 0.62, 0.12 + i * 0.13, 0.24, '#c9c3b4']);

export function Island({ still }: { still: boolean }) {
  return (
    <>
      <Sea still={still} />
      <Land radius={7.6} seed={1} from={-0.4} to={0.16} color="#d9bf8c" />
      <Land radius={7} seed={1} from={0} to={0.44} color="#3f8f5f" />
      <Land radius={2.95} seed={4} from={0.3} to={0.85} color="#54a568" z={-1.5} />
      {PATHS.map((points, i) => <Path key={i} points={points} y={0.455 + i * 0.0015} />)}
      <Blocks items={DOCK} />
      <Blocks items={STAIRS} />
      <Nature />
      <Clinic />
      <SolarHouse still={still} />
      <CoatPlaza still={still} />
      <Quarry still={still} />
      <Lighthouse still={still} />
      <RadioTower still={still} />
      <BuildSite still={still} />
      <Workshop still={still} />
      <group position={PLACES.sobre} rotation={[0, -0.15, 0]}><School /></group>
    </>
  );
}

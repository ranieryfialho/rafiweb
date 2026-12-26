// Raniery em 3D, esculpido em código com as proporções medidas em foto. Frente do rosto em +z.
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Beams, random, type Beam, type V3 } from './parts';

const SKIN = new THREE.Color('#d39a78');
const ROSY = new THREE.Color('#c47a62');
const DEEP = new THREE.Color('#a06a50');
const LIP = new THREE.Color('#b26f62');
const BEARD = new THREE.Color('#3a2a24');
const HAIR = '#1c1716';
const GOLD = '#c9a35c';

const { lerp, smoothstep: smooth } = THREE.MathUtils;
const bump = (x: number, y: number, cx: number, cy: number, sx: number, sy: number) => Math.exp(-(((x - cx) / sx) ** 2) - ((y - cy) / sy) ** 2);

/** Interpola [posição, valor] com curva suave. */
function profile(points: Array<[number, number]>) {
  const slope = points.map((_, i) => {
    const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(points.length - 1, i + 1)]];
    return (b[1] - a[1]) / (b[0] - a[0]);
  });
  return (at: number) => {
    const i = Math.min(points.length - 1, Math.max(1, points.findIndex(([x]) => x >= at)));
    const [[x0, y0], [x1, y1]] = [points[i - 1], points[i]];
    const h = x1 - x0;
    const t = THREE.MathUtils.clamp((at - x0) / h, 0, 1);
    return Math.max(y0 * (1 + 2 * t) * (1 - t) ** 2 + h * slope[i - 1] * t * (1 - t) ** 2 + y1 * t * t * (3 - 2 * t) + h * slope[i] * t * t * (t - 1), Math.min(y0, y1));
  };
}
const BOTTOM = -1.17;
const TOP = 1.27;
const width = profile([[-1.17, 0.02], [-1.13, 0.22], [-1.02, 0.4], [-0.85, 0.56], [-0.6, 0.66], [-0.3, 0.7], [0.1, 0.725], [0.5, 0.72], [0.85, 0.69], [1.08, 0.55], [1.21, 0.31], [1.27, 0.02]]);
const front = profile([[-1.17, 0.42], [-1.1, 0.62], [-0.95, 0.72], [-0.6, 0.755], [-0.2, 0.77], [0.3, 0.79], [0.7, 0.78], [0.95, 0.69], [1.12, 0.5], [1.27, 0.02]]);
const back = profile([[-1.17, -0.1], [-0.9, 0.15], [-0.5, 0.52], [0, 0.85], [0.5, 0.95], [0.9, 0.8], [1.12, 0.52], [1.27, 0.02]]);
// Linha do cabelo e contorno da barba: [ângulo a partir da frente, altura].
const hairline = profile([[0, 0.98], [0.5, 0.98], [0.78, 0.92], [0.95, 0.76], [1.06, 0.5], [1.15, 0.22], [1.26, -0.12], [1.42, -0.1], [1.56, 0.16], [1.8, 0.06], [2.1, -0.4], [3.2, -0.6]]);
const jawline = profile([[0, -0.86], [0.45, -0.82], [0.7, -0.66], [0.95, -0.42], [1.15, -0.16], [1.26, -0.05], [1.44, -0.08], [1.6, -0.6], [3.2, -2]]);

/** Linha da boca, com o canto esquerdo dele um pouco mais alto. */
const mouth = (x: number) => -0.635 + 0.045 * x + 0.8 * x * x;
const lips = (x: number, y: number) => {
  const half = Math.sqrt(Math.max(0, 1 - (x / 0.245) ** 2));
  const d = y - mouth(x);
  const upper = half * (0.075 - 0.018 * bump(x, 0, 0, 0, 0.035, 1));
  return { upper: d >= 0 ? smooth(upper - d, 0, 0.018) : 0, lower: d < 0 ? smooth(half * 0.12 + d, 0, 0.02) : 0, d, half };
};

interface Point { p: THREE.Vector3; a: number }

/** Um ponto da superfície da cabeça: ângulo em volta dela e altura. */
function surface(a: number, y: number): Point {
  const [s, c] = [Math.sin(a), Math.cos(a)];
  const r = (Math.abs(s) ** 2.3 + Math.abs(c) ** 2.3) ** (-1 / 2.3);
  const p = new THREE.Vector3(width(y) * s * r, y, (c > 0 ? front(y) : back(y)) * c * r);
  if (c > 0) {
    const x = p.x;
    const m = Math.abs(x);
    let z = 0;
    // Nariz: dorso, ponta e asas.
    const down = THREE.MathUtils.clamp((0.3 - y) / 0.56, 0, 1);
    const under = smooth(y, -0.4, -0.26);
    const ridge = lerp(0.07, 0.115, down);
    z += (0.03 + 0.17 * down ** 1.1) * Math.exp(-((x / ridge) ** 2)) * (1 - smooth(y, 0.2, 0.44)) * under;
    z += 0.07 * bump(x, y, 0, -0.225, 0.105, 0.085);
    z += 0.17 * bump(m, y, 0.14, -0.26, 0.058, 0.07) * under;
    // Órbitas, sobrancelhas, maçãs, sulco e queixo.
    z -= 0.085 * bump(m, y, 0.32, 0.18, 0.17, 0.12);
    z += 0.035 * bump(m, y, 0.32, 0.4, 0.24, 0.07);
    z += 0.05 * bump(m, y, 0.42, -0.16, 0.18, 0.17);
    z -= 0.02 * bump(m, y, 0.265 + (-0.35 - y) * 0.25, -0.42, 0.035, 0.16);
    z += 0.05 * bump(x, y, 0, -0.6, 0.27, 0.2);
    z -= 0.02 * bump(x, y, 0, -0.81, 0.15, 0.045);
    z += 0.05 * bump(x, y, 0, -1, 0.17, 0.11);
    // Lábios.
    const { d, half, upper, lower } = lips(x, y);
    z += 0.022 * upper * Math.sin(Math.min(1, d / 0.075) * Math.PI * 0.85 + 0.3) + 0.032 * lower * Math.sin(Math.min(1, -d / 0.12) * Math.PI);
    z -= 0.018 * half * Math.exp(-((d / 0.012) ** 2));
    p.z += z * smooth(c, 0.05, 0.4);
  }
  return { p, a: Math.abs(a) };
}

const soft = (p: THREE.Vector3, x: number, y: number, w: number, h: number, r: number, edge: number) => {
  const dx = Math.max(Math.abs(p.x - x) - w + r, 0);
  const dy = Math.max(Math.abs(p.y - y) - h + r, 0);
  return smooth(r - Math.hypot(dx, dy), -edge, edge);
};

/** Quanto há de barba em um ponto: cavanhaque fechado e laterais ralas. */
function beard({ p, a }: Point) {
  const face = p.z > 0.2 ? 1 : 0;
  const clear = Math.max(soft(p, 0, -0.65, 0.29, 0.125, 0.11, 0.02) * (1 - soft(p, 0, -0.8, 0.09, 0.07, 0.04, 0.03)), lips(p.x, p.y).upper, lips(p.x, p.y).lower);
  const gap = soft(p, 0.2, -0.82, 0.085, 0.07, 0.06, 0.035) + soft(p, -0.2, -0.82, 0.085, 0.07, 0.06, 0.035);
  const droop = p.y + 0.55 * p.x * p.x;
  const goatee = face * Math.min(soft(p, 0, -0.8, 0.4, 0.42, 0.15, 0.035), smooth(-0.405 - droop, -0.02, 0.03)) * (1 - clear) * (1 - 0.7 * gap);
  const jaw = smooth(jawline(a) - p.y, -0.04, 0.1) * (1 - face * soft(p, 0, -0.62, 0.36, 0.2, 0.1, 0.03));
  return { goatee, jaw: Math.min(jaw, 1 - goatee) };
}

function headGeometry() {
  const [cols, rows] = [150, 170];
  const position: number[] = [];
  const colors: number[] = [];
  const index: number[] = [];
  const color = new THREE.Color();
  for (let r = 0; r <= rows; r++) {
    const t = r / rows;
    const y = lerp(BOTTOM, TOP, t < 0.06 ? t * t / 0.06 : t > 0.94 ? 1 - (1 - t) ** 2 / 0.06 : t);
    for (let c = 0; c <= cols; c++) {
      const u = (c / cols) * 2 - 1;
      const point = surface(Math.sign(u) * Math.abs(u) ** 1.5 * Math.PI, y);
      const { p } = point;
      const m = Math.abs(p.x);
      const { goatee, jaw } = beard(point);
      const lip = p.z > 0.3 ? lips(p.x, p.y) : { upper: 0, lower: 0, d: 1, half: 0 };
      color.copy(SKIN);
      if (p.z > 0) {
        color.lerp(ROSY, 0.35 * bump(m, y, 0.42, -0.14, 0.2, 0.16) + 0.3 * bump(p.x, y, 0, -0.26, 0.14, 0.1));
        color.lerp(DEEP, 0.55 * bump(m, y, 0.3, 0.07, 0.17, 0.07) + 0.45 * bump(m, y, 0.3, 0.27, 0.18, 0.06) + 0.7 * bump(m, y, 0.075, -0.335, 0.035, 0.018));
      }
      color.lerp(BEARD, goatee * 0.7 + jaw * 0.3);
      color.lerp(LIP, Math.max(lip.upper, lip.lower * 0.85));
      if (lip.half > 0) color.lerp(BEARD, 0.8 * Math.exp(-((lip.d / 0.01) ** 2)));
      position.push(p.x, p.y, p.z);
      colors.push(color.r, color.g, color.b);
      if (r < rows && c < cols) {
        const i = r * (cols + 1) + c;
        index.push(i, i + 1, i + cols + 1, i + 1, i + cols + 2, i + cols + 1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

const normalAt = (a: number, y: number) => {
  const { p } = surface(a, y);
  return surface(a + 0.02, y).p.sub(p).cross(surface(a, y + 0.02).p.sub(p)).normalize();
};

/** Mechas afinadas, todas em uma malha só. */
class Strands {
  private position: number[] = [];
  private colors: number[] = [];
  private normals: number[] = [];
  add(points: THREE.Vector3[], radius: number, color: THREE.Color, sides = 4, steps = points.length * 2) {
    const curve = new THREE.CatmullRomCurve3(points);
    const rings: THREE.Vector3[][] = [];
    const out: THREE.Vector3[][] = [];
    const side = new THREE.Vector3();
    const up = new THREE.Vector3();
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const center = curve.getPoint(t);
      const along = curve.getTangent(t);
      side.set(along.z, 0.01, -along.x).normalize();
      up.crossVectors(along, side);
      const r = radius * Math.sqrt(1 - t ** 2.2) * (0.75 + 0.25 * Math.sin(t * Math.PI));
      out.push(Array.from({ length: sides }, (_, k) => {
        const w = (k / sides) * Math.PI * 2;
        return new THREE.Vector3().addScaledVector(side, Math.cos(w)).addScaledVector(up, Math.sin(w));
      }));
      rings.push(Array.from({ length: sides }, (_, k) => {
        const w = (k / sides) * Math.PI * 2;
        return center.clone().addScaledVector(side, Math.cos(w) * r).addScaledVector(up, Math.sin(w) * r * 0.7);
      }));
    }
    for (let i = 0; i < steps; i++) for (let k = 0; k < sides; k++) {
      const n = (k + 1) % sides;
      for (const [row, col] of [[i, k], [i, n], [i + 1, k], [i, n], [i + 1, n], [i + 1, k]]) {
        this.position.push(...rings[row][col].toArray());
        this.normals.push(...out[row][col].toArray());
        this.colors.push(color.r, color.g, color.b);
      }
    }
  }
  build() {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.position, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(this.normals, 3));
    return geometry;
  }
}

function hairGeometry() {
  const next = random(29);
  const strands = new Strands();
  const tone = () => new THREE.Color(HAIR).multiplyScalar(0.8 + next() * 0.9);
  // Laterais curtas, penteadas para trás e para baixo.
  for (let i = 0; i < 2400; i++) {
    const a = (next() * 2 - 1) * Math.PI;
    const y = lerp(-0.6, 1.1, next());
    if (y < hairline(Math.abs(a)) - 0.01 || (y > 0.95 && Math.abs(a) < 1.2)) continue;
    const { p } = surface(a, y);
    const n = normalAt(a, y);
    const flow = surface(a + Math.sign(a) * 0.12, y - 0.1).p.sub(p);
    strands.add([p.clone().addScaledVector(n, -0.01), p.clone().addScaledVector(n, 0.034).addScaledVector(flow, 0.6), p.clone().addScaledVector(n, 0.018).addScaledVector(flow, 1.3)], 0.021, tone(), 3, 3);
  }
  // Topo comprido: sobe na frente e cai para a esquerda dele.
  for (let i = 0; i < 1000; i++) {
    const x = lerp(-0.6, 0.6, next());
    const z = lerp(-0.62, 0.66, next() ** 0.75);
    const a = Math.atan2(x, z);
    // Acha a altura da superfície acima desse ponto.
    let y = TOP - 0.004;
    while (y > 0.5) {
      const { p } = surface(a, y);
      if (Math.hypot(p.x, p.z) >= Math.hypot(x, z)) break;
      y -= 0.012;
    }
    if (y < hairline(Math.abs(a)) + 0.005) continue;
    const { p } = surface(a, y);
    const forward = smooth(z, -0.45, 0.5);
    const lift = lerp(0.12, 0.27, forward) * (0.75 + next() * 0.4) * lerp(0.65, 1, smooth(x, -0.62, -0.15)) * lerp(1, 0.7, smooth(x, 0.3, 0.6));
    const sweep = (0.3 + next() * 0.14) * lerp(1, 0.3, smooth(x, 0, 0.5));
    const away = -0.08 - 0.22 * (1 - forward) + (next() - 0.5) * 0.12;
    strands.add([
      p.clone().add(new THREE.Vector3(-0.01, -0.03, -0.01)),
      p.clone().add(new THREE.Vector3(sweep * 0.06, lift * 0.55, 0.02 * forward)),
      p.clone().add(new THREE.Vector3(sweep * 0.42, lift * 0.98, away * 0.5)),
      p.clone().add(new THREE.Vector3(sweep, lift * (0.95 + next() * 0.25), away)),
    ], 0.028 + next() * 0.02, tone(), 3, 5);
  }
  return strands.build();
}

/** Couro cabeludo escuro sob as mechas. */
function scalpGeometry() {
  const position: number[] = [];
  const index: number[] = [];
  const [cols, rows] = [90, 40];
  for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) {
    const a = ((c / cols) * 2 - 1) * Math.PI;
    const y = lerp(hairline(Math.abs(a)), TOP - 0.001, (r / rows) ** 0.8);
    const p = surface(a, y).p.addScaledVector(normalAt(a, Math.min(y, 1.2)), 0.012 * smooth(r, 0, 3) + 0.004);
    position.push(p.x, p.y, p.z);
    if (r < rows && c < cols) {
      const i = r * (cols + 1) + c;
      index.push(i, i + 1, i + cols + 1, i + 1, i + cols + 2, i + cols + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

function beardGeometry() {
  const next = random(71);
  const strands = new Strands();
  const tone = () => new THREE.Color('#2a1e1a').multiplyScalar(0.75 + next() * 0.9);
  for (let i = 0; i < 11000; i++) {
    const a = (next() * 2 - 1) * 1.45;
    const y = lerp(-1.15, -0.1, next());
    const point = surface(a, y);
    const { goatee, jaw } = beard(point);
    if (next() > goatee * 0.75 + jaw * 0.2) continue;
    const { p } = point;
    const n = normalAt(a, y);
    const above = y > -0.62;
    const flow = new THREE.Vector3(p.x * (above ? 0.9 : 0.25) + (next() - 0.5) * 0.25, -1, 0.15).normalize();
    const length = (goatee <= 0.4 ? 0.03 : y > -0.56 ? 0.045 : 0.055) * (0.7 + next() * 0.7);
    strands.add([p.clone().addScaledVector(n, -0.004), p.clone().addScaledVector(n, 0.012).addScaledVector(flow, length * 0.55), p.clone().addScaledVector(n, 0.012).addScaledVector(flow, length)], goatee > 0.4 ? 0.0055 : 0.0042, tone(), 3, 2);
  }
  // Sobrancelhas: quase retas, com a ponta de fora descendo.
  for (const s of [-1, 1]) for (let i = 0; i < 260; i++) {
    const t = next();
    const x = lerp(0.12, 0.555, t);
    const thick = lerp(0.034, 0.012, smooth(t, 0.45, 1));
    const y = 0.355 + 0.04 * Math.sin(t * Math.PI * 0.78) - 0.05 * t * t + (next() * 2 - 1) * thick;
    const a = Math.asin(Math.min(0.99, x / 0.86)) * s;
    const { p } = surface(a, y);
    const flow = new THREE.Vector3(s, lerp(0.7, -0.35, t), -0.35 * t).normalize();
    strands.add([p.clone(), p.clone().addScaledVector(flow, 0.035).add(new THREE.Vector3(0, 0, 0.018)), p.clone().addScaledVector(flow, 0.07).add(new THREE.Vector3(0, 0, 0.012))], 0.0075, tone().multiplyScalar(1.5), 3, 2);
  }
  return strands.build();
}

function shirtGeometry() {
  const geometry = new THREE.IcosahedronGeometry(1, 7);
  const { position } = geometry.attributes;
  const p = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    p.fromBufferAttribute(position, i);
    p.divideScalar((Math.abs(p.x) ** 2.5 + Math.abs(p.y) ** 2.5 + Math.abs(p.z) ** 2.5) ** 0.4);
    const up = smooth(p.y, 0.1, 1);
    position.setXYZ(i, p.x * 1.62 * (1 - 0.42 * up), p.y * 1.25 - 2.42, p.z * 0.74 * (1 - 0.3 * up));
  }
  geometry.computeVertexNormals();
  return geometry;
}

const lens = (() => {
  const [w, h, r] = [0.262, 0.178, 0.085];
  const s = new THREE.Shape();
  s.moveTo(-w + r, -h).lineTo(w - r, -h).quadraticCurveTo(w, -h, w, -h + r).lineTo(w, h - r).quadraticCurveTo(w, h, w - r, h).lineTo(-w + r, h).quadraticCurveTo(-w, h, -w, h - r).lineTo(-w, -h + r).quadraticCurveTo(-w, -h, -w + r, -h);
  return s;
})();
const rim = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lens.getPoints(6).map((p) => new THREE.Vector3(p.x, p.y, 0)), true), 70, 0.0055, 5, true);
const FRAME: Beam[] = [
  [[-0.13, 0.155, 0.965], [-0.055, 0.185, 0.985], 0.016, GOLD], [[-0.055, 0.185, 0.985], [0.055, 0.185, 0.985], 0.016, GOLD], [[0.055, 0.185, 0.985], [0.13, 0.155, 0.965], 0.016, GOLD],
  ...[-1, 1].flatMap((s): Beam[] => [
    [[s * 0.55, 0.165, 0.87], [s * 0.7, 0.17, 0.77], 0.018, GOLD], [[s * 0.7, 0.17, 0.77], [s * 0.76, 0.12, -0.02], 0.018, '#5b4a35'],
    [[s * 0.115, 0.08, 0.95], [s * 0.1, -0.02, 0.9], 0.012, GOLD],
  ]),
];
const print = new THREE.Shape(([[-0.3, -0.34], [-0.24, 0.12], [-0.06, 0.05], [0.14, 0.3], [0.32, 0.24], [0.26, -0.3], [0.12, -0.34], [0.1, 0], [-0.08, -0.16], [-0.14, -0.38]] as const).map(([x, y]) => new THREE.Vector2(x, y)));

const R = 0.185;
/** Pálpebra: meia esfera que gira no eixo dos cantos do olho. */
const lid = new THREE.SphereGeometry(R * 1.055, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2);
/** Giro de cada pálpebra com o olho aberto. */
const LID = { upper: -0.27, lower: Math.PI + 0.27 };

function Eye({ side, upper }: { side: 1 | -1; upper: (lid: THREE.Mesh | null) => void }) {
  return (
    <group position={[side * 0.325, 0.165, 0.555]} rotation={[0, side * 0.1, side * 0.03]}>
      <mesh><sphereGeometry args={[R, 28, 20]} /><meshStandardMaterial color="#ddd2c8" roughness={0.35} /></mesh>
      <group rotation={[0.02, -side * 0.08, 0]}>
        <mesh position={[0, 0, R * 0.9]} rotation-x={Math.PI / 2} scale={[1, 0.29, 1]}><sphereGeometry args={[0.078, 24, 12]} /><meshStandardMaterial color="#3a2417" roughness={0.18} /></mesh>
        <mesh position={[0, 0, 0.1825]} rotation-x={Math.PI / 2} scale={[1, 0.25, 1]}><sphereGeometry args={[0.032, 16, 10]} /><meshStandardMaterial color="#080605" roughness={0.1} /></mesh>
        <mesh position={[-0.022, 0.02, 0.189]}><sphereGeometry args={[0.008, 8, 8]} /><meshBasicMaterial color="#ffffff" /></mesh>
      </group>
      <mesh ref={upper} geometry={lid} rotation-x={LID.upper}><meshStandardMaterial color="#b98063" roughness={0.75} side={THREE.DoubleSide} /></mesh>
      <mesh geometry={lid} rotation-x={LID.lower}><meshStandardMaterial color="#c48c6e" roughness={0.75} side={THREE.DoubleSide} /></mesh>
    </group>
  );
}

/** aim: para onde olhar, de -1 a 1 em cada eixo. */
export function Avatar({ aim }: { aim: { current: { x: number; y: number } } }) {
  const head = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const lids = useRef<Array<THREE.Mesh | null>>([]);
  const shapes = useMemo(() => ({ head: headGeometry(), scalp: scalpGeometry(), hair: hairGeometry(), beard: beardGeometry(), shirt: shirtGeometry() }), []);

  useFrame(({ clock }, delta) => {
    const time = clock.elapsedTime;
    const k = 1 - Math.exp(-delta * 4);
    head.current!.rotation.y += (0.06 + aim.current.x * 0.5 - head.current!.rotation.y) * k;
    head.current!.rotation.x += (aim.current.y * 0.2 - head.current!.rotation.x) * k;
    head.current!.rotation.z = Math.sin(time * 0.7) * 0.012;
    body.current!.position.y = Math.sin(time * 1.6) * 0.012;
    const blink = Math.max(0, 1 - Math.abs((time % 4.2) - 4.08) / 0.09);
    lids.current.forEach((mesh) => { if (mesh) mesh.rotation.x = LID.upper + blink * 0.54; });
  });

  return (
    <group ref={body}>
      <mesh geometry={shapes.shirt} castShadow receiveShadow><meshStandardMaterial color="#26242a" roughness={0.95} flatShading /></mesh>
      <mesh position={[0.5, -2.04, 0.77]} rotation={[-0.12, 0.2, 0]}><shapeGeometry args={[print]} /><meshStandardMaterial color="#e23b22" roughness={0.9} /></mesh>
      <mesh position={[0, -1.06, -0.08]} castShadow receiveShadow><cylinderGeometry args={[0.47, 0.53, 0.7, 32]} /><meshStandardMaterial color="#b87e60" roughness={0.8} /></mesh>
      <mesh position={[0, -1.31, -0.03]} rotation-x={Math.PI / 2 + 0.16} castShadow><torusGeometry args={[0.56, 0.055, 8, 32]} /><meshStandardMaterial color="#1b1a1f" roughness={0.95} /></mesh>
      <group ref={head} rotation-y={0.06}>
        <mesh geometry={shapes.head} castShadow receiveShadow><meshStandardMaterial vertexColors roughness={0.62} /></mesh>
        <mesh geometry={shapes.scalp}><meshStandardMaterial color={HAIR} roughness={0.9} /></mesh>
        <mesh geometry={shapes.hair} castShadow><meshStandardMaterial vertexColors roughness={0.5} /></mesh>
        <mesh geometry={shapes.beard}><meshStandardMaterial vertexColors roughness={0.8} /></mesh>
        {([-1, 1] as const).map((s, i) => (
          <group key={s}>
            <Eye side={s} upper={(mesh) => { lids.current[i] = mesh; }} />
            <group position={[s * 0.75, 0.02, -0.08]} rotation={[0.12, s * 0.42, s * -0.1]}>
              <mesh scale={[0.05, 0.23, 0.14]} castShadow><sphereGeometry args={[1, 20, 16]} /><meshStandardMaterial color="#c68a6c" roughness={0.7} /></mesh>
              <mesh position={[s * 0.02, 0.03, 0]} rotation-y={Math.PI / 2} scale={[0.115, 0.185, 0.3]}><torusGeometry args={[1, 0.16, 8, 24]} /><meshStandardMaterial color="#d09673" roughness={0.7} /></mesh>
            </group>
            <group position={[s * 0.35, 0.075, 0.93]} rotation-y={s * 0.2}>
              <mesh><shapeGeometry args={[lens]} /><meshStandardMaterial color="#bfe0ff" transparent opacity={0.09} roughness={0.1} depthWrite={false} /></mesh>
              <mesh geometry={rim}><meshStandardMaterial color="#eef6ff" transparent opacity={0.55} roughness={0.2} /></mesh>
            </group>
          </group>
        ))}
        <Beams items={FRAME} shadow={false} />
        <mesh position={[0.775, -0.17, -0.04] as V3} rotation={[0, 0.42, Math.PI / 2]}><cylinderGeometry args={[0.045, 0.045, 0.06, 20]} /><meshStandardMaterial color="#4b4e55" metalness={0.6} roughness={0.35} /></mesh>
      </group>
    </group>
  );
}

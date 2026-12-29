// Peças da ilha: tudo é geometria gerada em código, sem arquivos de modelo.
import { useFrame } from '@react-three/fiber';
import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

export type V3 = [number, number, number];
/** x, y da base, z, largura, altura, profundidade, cor, giro em y */
export type Block = [number, number, number, number, number, number, string, number?];

const cube = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
const cone = new THREE.ConeGeometry(0.5, 1, 7).translate(0, 0.5, 0);
const ball = new THREE.IcosahedronGeometry(0.5, 1).translate(0, 0.5, 0);
const shapes = { cube, cone, ball };

/** Muitas peças iguais em uma só chamada de desenho. */
export function Blocks({ items, shape = 'cube', glow = false }: { items: Block[]; shape?: keyof typeof shapes; glow?: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current!;
    const o = new THREE.Object3D();
    const color = new THREE.Color();
    items.forEach(([x, y, z, w, h, d, c, turn = 0], i) => {
      o.position.set(x, y, z);
      o.rotation.y = turn;
      o.scale.set(w, h, d);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      mesh.setColorAt(i, color.set(c));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [items]);
  return (
    <instancedMesh ref={ref} args={[shapes[shape], undefined, items.length]} castShadow={!glow} receiveShadow={!glow}>
      {glow ? <meshBasicMaterial toneMapped={false} /> : <meshStandardMaterial roughness={0.85} flatShading />}
    </instancedMesh>
  );
}

/** Sorteio repetível, para a ilha ser sempre a mesma. */
export function random(seed: number) {
  let s = seed;
  return () => (s = (s * 48271) % 2147483647) / 2147483647;
}

export function coast(radius: number, seed: number) {
  return Array.from({ length: 44 }, (_, i) => {
    const a = (i / 44) * Math.PI * 2;
    const r = radius * (1 + 0.07 * Math.sin(a * 3 + seed) + 0.05 * Math.sin(a * 5 + seed * 2.3) + 0.02 * Math.sin(a * 11 + seed));
    return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r);
  });
}

export function Land({ radius, seed, from, to, color, x = 0, z = 0 }: { radius: number; seed: number; from: number; to: number; color: string; x?: number; z?: number }) {
  const geometry = useMemo(() => {
    const bevel = 0.09;
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(coast(radius, seed)), { depth: to - from - bevel, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, curveSegments: 1 });
    return g.rotateX(-Math.PI / 2).translate(0, from, 0);
  }, [radius, seed, from, to]);
  return (
    <mesh geometry={geometry} position={[x, 0, z]} castShadow receiveShadow>
      <meshStandardMaterial color={color} roughness={0.95} flatShading />
    </mesh>
  );
}

export function Path({ points, y, width = 0.34 }: { points: Array<[number, number]>; y: number; width?: number }) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, y, z)));
    const vertices: number[] = [];
    const index: number[] = [];
    for (let i = 0; i <= 40; i++) {
      const p = curve.getPoint(i / 40);
      const t = curve.getTangent(i / 40);
      vertices.push(p.x - t.z * width / 2, y, p.z + t.x * width / 2, p.x + t.z * width / 2, y, p.z - t.x * width / 2);
      if (i < 40) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    g.setIndex(index);
    g.computeVertexNormals();
    return g;
  }, [points, y, width]);
  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial color="#d8c49c" roughness={1} side={THREE.DoubleSide} />
    </mesh>
  );
}

/** Pontos de luz que correm por um caminho. */
export function Pulses({ points, color, count = 4, speed = 0.18, size = 0.07, still }: { points: V3[]; color: string; count?: number; speed?: number; size?: number; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.1), [points]);
  const place = (time: number) => group.current?.children.forEach((dot, i) => curve.getPoint((time * speed + i / count) % 1, dot.position));
  useLayoutEffect(() => place(0));
  useFrame(({ clock }) => { if (!still) place(clock.elapsedTime); });
  return (
    <group ref={group}>
      {Array.from({ length: count }, (_, i) => (
        <mesh key={i}><sphereGeometry args={[size, 10, 8]} /><meshBasicMaterial color={color} toneMapped={false} /></mesh>
      ))}
    </group>
  );
}

export type Beam = [from: V3, to: V3, width: number, color: string];

/** Barras entre dois pontos, para treliças e postes inclinados. */
export function Beams({ items, shadow = true, glow = false }: { items: Beam[]; shadow?: boolean; glow?: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current!;
    const o = new THREE.Object3D();
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    items.forEach(([from, to, width, color], i) => {
      a.set(...from);
      b.set(...to).sub(a);
      o.position.copy(a);
      o.scale.set(width, b.length(), width);
      o.quaternion.setFromUnitVectors(THREE.Object3D.DEFAULT_UP, b.normalize());
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      mesh.setColorAt(i, new THREE.Color(color));
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [items]);
  return (
    <instancedMesh ref={ref} args={[cube, undefined, items.length]} castShadow={shadow && !glow}>
      {glow ? <meshBasicMaterial toneMapped={false} /> : <meshStandardMaterial roughness={0.8} flatShading />}
    </instancedMesh>
  );
}

export function Drum({ top, bottom, h, color, at, sides = 14, glow = false }: { top: number; bottom: number; h: number; color: string; at: V3; sides?: number; glow?: boolean }) {
  return (
    <mesh position={[at[0], at[1] + h / 2, at[2]]} castShadow={!glow} receiveShadow={!glow}>
      <cylinderGeometry args={[top, bottom, h, sides]} />
      {glow ? <meshBasicMaterial color={color} toneMapped={false} /> : <meshStandardMaterial color={color} roughness={0.85} flatShading />}
    </mesh>
  );
}

/** Telhado de duas águas com as paredes triangulares. */
export function Gable({ width, depth, rise, y, wall, roof }: { width: number; depth: number; rise: number; y: number; wall: string; roof: string }) {
  const pitch = Math.atan2(rise, depth / 2);
  const slope = Math.hypot(rise, depth / 2) + 0.16;
  const geometry = useMemo(() => {
    const shape = new THREE.Shape([new THREE.Vector2(-depth / 2, 0), new THREE.Vector2(depth / 2, 0), new THREE.Vector2(0, rise)]);
    return new THREE.ExtrudeGeometry(shape, { depth: width, bevelEnabled: false }).rotateY(Math.PI / 2).translate(-width / 2, y, 0);
  }, [width, depth, rise, y]);
  return (
    <>
      <mesh geometry={geometry} castShadow><meshStandardMaterial color={wall} /></mesh>
      {[1, -1].map((side) => (
        <mesh key={side} position={[0, y + rise / 2, side * (depth / 4 + 0.05)]} rotation={[side * pitch, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[width + 0.22, 0.06, slope]} /><meshStandardMaterial color={roof} roughness={0.9} />
        </mesh>
      ))}
    </>
  );
}

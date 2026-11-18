"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { sceneState } from "@/lib/sceneState";
import { SCENE_PRESETS } from "@/lib/scenePresets";

const VERT = /* glsl */ `
  uniform float uExplode, uTime;
  attribute vec3 aDir; attribute vec3 aCenter; attribute float aSeed;
  varying vec3 vN; varying vec3 vView;
  mat3 rot(vec3 ax, float a){
    ax = normalize(ax); float s=sin(a), c=cos(a), o=1.0-c;
    return mat3(o*ax.x*ax.x+c, o*ax.x*ax.y-ax.z*s, o*ax.z*ax.x+ax.y*s,
                o*ax.x*ax.y+ax.z*s, o*ax.y*ax.y+c, o*ax.y*ax.z-ax.x*s,
                o*ax.z*ax.x-ax.y*s, o*ax.y*ax.z+ax.x*s, o*ax.z*ax.z+c);
  }
  void main(){
    float push = uExplode*(0.6+aSeed*1.4) + 0.06*sin(uTime*1.2+aSeed*20.0);
    vec3 p = position - aCenter;
    p = rot(aDir, uExplode*aSeed*2.4+uTime*0.1*aSeed) * p;
    p += aCenter + aDir*push;
    vec4 mv = modelViewMatrix*vec4(p,1.0);
    vN = normalize(normalMatrix*aDir);
    vView = -mv.xyz;
    gl_Position = projectionMatrix*mv;
  }`;

const FILL = /* glsl */ `
  uniform vec3 uA, uB; uniform float uOpacity;
  varying vec3 vN; varying vec3 vView;
  void main(){
    float f = pow(1.0-abs(dot(normalize(vN), normalize(vView))), 2.0);
    vec3 col = mix(uA, uB, f);
    gl_FragColor = vec4(col*(0.5+f*1.6), (0.12+f*0.55)*uOpacity);
  }`;

const WIRE = /* glsl */ `
  uniform vec3 uB; uniform float uOpacity;
  void main(){ gl_FragColor = vec4(uB*1.3, 0.85*uOpacity); }`;

function buildShards(detail: number) {
  const base = new THREE.IcosahedronGeometry(1.9, detail).toNonIndexed();
  const pos = base.getAttribute("position");
  const n = pos.count;
  const dir = new Float32Array(n * 3);
  const center = new Float32Array(n * 3);
  const seed = new Float32Array(n);
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const mid = new THREE.Vector3();
  for (let i = 0; i < n; i += 3) {
    a.fromBufferAttribute(pos, i);
    b.fromBufferAttribute(pos, i + 1);
    c.fromBufferAttribute(pos, i + 2);
    mid.copy(a).add(b).add(c).divideScalar(3);
    const d = mid.clone().normalize();
    const s = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
    for (let k = 0; k < 3; k++) {
      const o = (i + k) * 3;
      dir.set([d.x, d.y, d.z], o);
      center.set([mid.x, mid.y, mid.z], o);
      seed[i + k] = s;
    }
  }
  base.setAttribute("aDir", new THREE.BufferAttribute(dir, 3));
  base.setAttribute("aCenter", new THREE.BufferAttribute(center, 3));
  base.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  return base;
}

export default function CyberCore({ detail = 1 }: { detail?: number }) {
  const group = useRef<THREE.Group>(null);
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const nucleus = useRef<THREE.Mesh>(null);
  const fillMat = useRef<THREE.ShaderMaterial>(null);
  const wireMat = useRef<THREE.ShaderMaterial>(null);
  const size = useThree((s) => s.size);
  const wide = size.width > 900;

  const geometry = useMemo(() => buildShards(detail), [detail]);
  const uniforms = useMemo(
    () => ({
      uExplode: { value: 0 },
      uTime: { value: 0 },
      uOpacity: { value: 1 },
      uA: { value: new THREE.Color("#8b5cf6") },
      uB: { value: new THREE.Color("#22d3ee") },
    }),
    []
  );

  // The wire pass needs its own uniform objects (a shared object would be written twice).
  const wireUniforms = useMemo(
    () => ({
      uExplode: { value: 0 },
      uTime: { value: 0 },
      uOpacity: { value: 1 },
      uA: { value: new THREE.Color("#8b5cf6") },
      uB: { value: new THREE.Color("#22d3ee") },
    }),
    []
  );

  useFrame((state, dt) => {
    const g = group.current;
    const fu = fillMat.current?.uniforms;
    const wu = wireMat.current?.uniforms;
    if (!g || !fu || !wu) return;
    const t = state.clock.elapsedTime;
    const k = Math.min(1, dt * 2.6);

    // Ease the core towards the active chapter's pose.
    const target = SCENE_PRESETS[sceneState.scene]?.core ?? SCENE_PRESETS[0].core;
    const c = sceneState.core;
    const intro = Math.min(1, t / 2.2); // assembled once on first load
    const pinned = sceneState.scene === 2 ? sceneState.local : 0; // Services: core comes apart panel by panel
    c.x += (target.x - c.x) * k;
    c.y += (target.y - c.y) * k;
    c.scale += (target.scale - c.scale) * k;
    c.opacity += (target.opacity - c.opacity) * k;
    c.explode += (target.explode + pinned * 1.8 - c.explode) * k;
    const explode = c.explode + (1 - intro) * 1.4;
    // On phones the core only shows at full strength in the hero; behind body text it stays faint.
    const opacity = c.opacity * (wide || sceneState.scene === 0 ? 1 : 0.4);

    for (const u of [fu, wu]) {
      u.uExplode.value = explode;
      u.uTime.value = t;
      u.uOpacity.value = opacity;
    }
    g.visible = opacity > 0.01;

    g.rotation.y = t * 0.25 + sceneState.pointerX * 0.7 + sceneState.progress * 6;
    g.rotation.x = Math.sin(t * 0.3) * 0.15 - sceneState.pointerY * 0.5;
    const side = wide ? 3.6 : 0;
    const mobileLift = wide ? 0 : 3.3;
    g.position.set(c.x * side, c.y * 3 + mobileLift * (sceneState.scene === 0 ? 1 : 0.4) + Math.sin(t * 0.8) * 0.12, -Math.abs(c.explode) * 0.3);
    g.scale.setScalar((wide ? 1 : 0.62) * c.scale);

    rings.current.forEach((r, i) => {
      if (!r) return;
      r.rotation.z = t * (0.45 - i * 0.3) * (i % 2 ? -1 : 1);
      (r.material as THREE.MeshBasicMaterial).opacity = 0.9 * opacity;
    });
    if (nucleus.current) {
      nucleus.current.scale.setScalar(1 + Math.sin(t * 2.4) * 0.08);
      (nucleus.current.material as THREE.MeshBasicMaterial).opacity = opacity;
    }
  });

  const ringDefs: [number, string, number][] = [
    [3.0, "#22d3ee", Math.PI / 2.4],
    [3.5, "#f0abfc", Math.PI / 1.7],
    [2.6, "#8b5cf6", 0.3],
  ];

  return (
    <group ref={group}>
      <mesh geometry={geometry}>
        <shaderMaterial
          ref={fillMat}
          uniforms={uniforms}
          vertexShader={VERT}
          fragmentShader={FILL}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh geometry={geometry}>
        <shaderMaterial ref={wireMat} uniforms={wireUniforms} vertexShader={VERT} fragmentShader={WIRE} transparent wireframe depthWrite={false} />
      </mesh>
      <mesh ref={nucleus}>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshBasicMaterial color="#f0abfc" transparent />
      </mesh>
      {ringDefs.map(([r, color, rx], i) => (
        <mesh
          key={color}
          ref={(el) => {
            rings.current[i] = el;
          }}
          rotation={[rx, 0, 0]}
        >
          <torusGeometry args={[r, 0.012, 8, 160]} />
          <meshBasicMaterial color={color} transparent />
        </mesh>
      ))}
    </group>
  );
}

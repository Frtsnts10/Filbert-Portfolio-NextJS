"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/lib/theme";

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

function Core({ detail, light }: { detail: number; light: boolean }) {
  const group = useRef<THREE.Group>(null);
  const rings = useRef<(THREE.Mesh | null)[]>([]);
  const fillMat = useRef<THREE.ShaderMaterial>(null);
  const wireMat = useRef<THREE.ShaderMaterial>(null);

  const geometry = useMemo(() => buildShards(detail), [detail]);
  // Separate uniform objects per pass (the fill and wire materials are written independently).
  const fillUniforms = useMemo(
    () => ({
      uExplode: { value: 0 },
      uTime: { value: 0 },
      uOpacity: { value: 1 },
      uA: { value: new THREE.Color(light ? "#4f46e5" : "#6366f1") },
      uB: { value: new THREE.Color(light ? "#4338ca" : "#a5b4fc") },
    }),
    [light]
  );
  const wireUniforms = useMemo(
    () => ({
      uExplode: { value: 0 },
      uTime: { value: 0 },
      uOpacity: { value: 1 },
      uA: { value: new THREE.Color(light ? "#4f46e5" : "#6366f1") },
      uB: { value: new THREE.Color(light ? "#4338ca" : "#a5b4fc") },
    }),
    [light]
  );

  useFrame((state) => {
    const g = group.current;
    const fu = fillMat.current?.uniforms;
    const wu = wireMat.current?.uniforms;
    if (!g || !fu || !wu) return;
    const t = state.clock.elapsedTime;
    // Assembles once on load, then idles with a slow breathing explode.
    const explode = Math.max(0, 1 - t / 2) * 1.4 + 0.12 + Math.sin(t * 0.7) * 0.06;
    for (const u of [fu, wu]) {
      u.uExplode.value = explode;
      u.uTime.value = t;
    }
    g.rotation.y = t * 0.25 + state.pointer.x * 0.6;
    g.rotation.x = Math.sin(t * 0.3) * 0.15 - state.pointer.y * 0.4;
    rings.current.forEach((r, i) => {
      if (r) r.rotation.z = t * (0.45 - i * 0.3) * (i % 2 ? -1 : 1);
    });
  });

  const ringDefs: [number, string, number][] = [
    [3.0, "#6366f1", Math.PI / 2.4],
    [3.5, "#10b981", Math.PI / 1.7],
  ];

  return (
    <group ref={group}>
      <mesh geometry={geometry}>
        <shaderMaterial
          ref={fillMat}
          uniforms={fillUniforms}
          vertexShader={VERT}
          fragmentShader={FILL}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={light ? THREE.NormalBlending : THREE.AdditiveBlending}
        />
      </mesh>
      <mesh geometry={geometry}>
        <shaderMaterial ref={wireMat} uniforms={wireUniforms} vertexShader={VERT} fragmentShader={WIRE} transparent wireframe depthWrite={false} />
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
          <meshBasicMaterial color={light && i === 1 ? "#047857" : color} transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  );
}

// A small self-contained canvas for the hero card. Rendering is paused while it is off screen.
export default function MiniCore({ detail = 1 }: { detail?: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const light = useTheme() === "light";

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 9], fov: 45 }}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
        frameloop={visible ? "always" : "never"}
      >
        <Core detail={detail} light={light} />
      </Canvas>
    </div>
  );
}

"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sceneState } from "@/lib/sceneState";
import { SCENE_PRESETS } from "@/lib/scenePresets";
import { buildRandoms, buildShapes, SHAPE_COUNT } from "./shapes";

const VERT = /* glsl */ `
  uniform float uTime, uMix, uSize; uniform vec3 uPointer;
  attribute vec3 aTo; attribute vec3 aRand;
  varying float vA; varying float vH;
  void main(){
    float m = smoothstep(0.0,1.0,clamp(uMix*1.25 - aRand.x*0.25,0.0,1.0));
    vec3 p = mix(position, aTo, m);
    float t = uTime*0.35;
    p += sin(vec3(p.y*0.7+t*2.0, p.z*0.7+t*1.7, p.x*0.7+t*2.3))*0.18*(0.4+aRand.y);
    float s = sin(m*3.14159)*1.2*aRand.z;
    float cs=cos(s), sn=sin(s);
    p.xz = mat2(cs,-sn,sn,cs)*p.xz;
    float ang = uTime*0.06; float ca=cos(ang), sa=sin(ang);
    p.xz = mat2(ca,-sa,sa,ca)*p.xz;
    vec4 mv = modelViewMatrix*vec4(p,1.0);
    vec2 d = mv.xy - uPointer.xy;
    float push = exp(-dot(d,d)*0.08)*2.2;
    mv.xy += normalize(d+1e-4)*push;
    mv.z += push*0.8;
    gl_Position = projectionMatrix*mv;
    float tw = 0.55+0.45*sin(uTime*1.5+aRand.x*40.0);
    gl_PointSize = uSize*(0.6+aRand.y*1.1)*(14.0/-mv.z)*(0.7+push*0.4);
    vA = (0.35+0.65*tw)*(0.5+aRand.z*0.5);
    vH = aRand.x;
  }`;

const FRAG = /* glsl */ `
  uniform vec3 uC1,uC2,uC3; varying float vA; varying float vH;
  void main(){
    vec2 c = gl_PointCoord-0.5; float d = length(c);
    if(d>0.5) discard;
    float a = pow(1.0-d*2.0,2.0)*vA;
    vec3 col = vH<0.5 ? mix(uC1,uC2,vH*2.0) : mix(uC2,uC3,(vH-0.5)*2.0);
    gl_FragColor = vec4(col*1.4, a);
  }`;

export default function Ambient({ count }: { count: number }) {
  const shapes = useMemo(() => buildShapes(count), [count]);
  const randoms = useMemo(() => buildRandoms(count), [count]);
  const geoRef = useRef<THREE.BufferGeometry>(null);
  const pair = useRef({ from: -1, to: -1 });
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMix: { value: 0 },
      uPointer: { value: new THREE.Vector3(999, 999, 0) },
      uSize: { value: 2.2 },
      uC1: { value: new THREE.Color("#8b5cf6") },
      uC2: { value: new THREE.Color("#22d3ee") },
      uC3: { value: new THREE.Color("#f0abfc") },
    }),
    []
  );

  useFrame((state, dt) => {
    const geo = geoRef.current;
    const u = matRef.current?.uniforms;
    if (!geo || !u) return;
    // Ease the blended shape towards the active chapter's preset (shortest, slow morph).
    const target = SCENE_PRESETS[sceneState.scene]?.shape ?? 0;
    sceneState.shape += (target - sceneState.shape) * Math.min(1, dt * 2.2);
    const f = Math.min(SHAPE_COUNT - 1 - 1e-3, Math.max(0, sceneState.shape));
    const idx = Math.min(SHAPE_COUNT - 2, Math.floor(f));
    if (pair.current.from !== idx) {
      pair.current = { from: idx, to: idx + 1 };
      const pos = geo.getAttribute("position") as THREE.BufferAttribute;
      const to = geo.getAttribute("aTo") as THREE.BufferAttribute;
      (pos.array as Float32Array).set(shapes[idx]);
      (to.array as Float32Array).set(shapes[idx + 1]);
      pos.needsUpdate = true;
      to.needsUpdate = true;
    }
    u.uMix.value = Math.min(1, Math.max(0, f - idx));
    u.uTime.value = state.clock.elapsedTime;
    u.uPointer.value.set(sceneState.pointerX * 9, sceneState.pointerY * 5, 0);
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry ref={geoRef}>
        <bufferAttribute attach="attributes-position" args={[shapes[0].slice(), 3]} />
        <bufferAttribute attach="attributes-aTo" args={[shapes[1].slice(), 3]} />
        <bufferAttribute attach="attributes-aRand" args={[randoms, 3]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={VERT}
        fragmentShader={FRAG}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

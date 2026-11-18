"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { useRef, useState } from "react";
import * as THREE from "three";
import { useScrollScene } from "@/lib/useScrollScene";
import { sceneState } from "@/lib/sceneState";
import type { GpuTier } from "@/lib/useGpuTier";
import Ambient from "./Ambient";
import CyberCore from "./CyberCore";

// Slow camera dolly + drift driven by scroll progress and the pointer.
function Rig() {
  useFrame(({ camera }) => {
    const p = sceneState.progress;
    camera.position.x += (sceneState.pointerX * 1.2 - camera.position.x) * 0.04;
    camera.position.y += (sceneState.pointerY * 0.8 + Math.sin(p * Math.PI * 2) * 1.2 - camera.position.y) * 0.04;
    camera.position.z = 14 - Math.sin(p * Math.PI) * 3.5;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene({ tier }: { tier: Exclude<GpuTier, "off"> }) {
  useScrollScene();
  const high = tier === "high";
  const [dpr, setDpr] = useState<[number, number]>(high ? [1, 1.75] : [1, 1.25]);

  return (
    <div className="fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 14], fov: 55, near: 0.1, far: 200 }}
        gl={{ antialias: false, powerPreference: "high-performance" }}
        onCreated={({ gl }) => gl.setClearColor(new THREE.Color("#05060f"), 1)}
        frameloop="always"
      >
        <fog attach="fog" args={["#05060f", 14, 40]} />
        <Rig />
        <Ambient count={high ? 32000 : 12000} />
        <CyberCore detail={high ? 1 : 0} />
        {high && (
          <EffectComposer multisampling={0}>
            <Bloom intensity={0.7} luminanceThreshold={0.55} luminanceSmoothing={0.4} mipmapBlur />
          </EffectComposer>
        )}
        <PerfGuard onDegrade={() => setDpr([1, 1])} />
      </Canvas>
    </div>
  );
}

// If the frame rate stays poor, drop the pixel ratio once instead of stuttering forever.
function PerfGuard({ onDegrade }: { onDegrade: () => void }) {
  const st = useRef({ frames: 0, last: 0, slow: 0, done: false });
  useFrame(({ clock }) => {
    const state = st.current;
    if (state.done) return;
    state.frames++;
    const now = clock.elapsedTime;
    if (now - state.last >= 1) {
      if (state.frames < 24 && now > 3) state.slow++;
      else state.slow = 0;
      state.frames = 0;
      state.last = now;
      if (state.slow >= 3) {
        state.done = true;
        onDegrade();
      }
    }
  });
  return null;
}

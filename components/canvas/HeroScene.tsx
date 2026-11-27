"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Environment, Lightformer, PerformanceMonitor, AdaptiveDpr } from "@react-three/drei";
import { EffectComposer, Bloom, Noise, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { blobFragment, blobVertex } from "./shaders";

function Blob({ mobile }: { mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const hover = useRef(0);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDensity: { value: 1.4 },
      uStrength: { value: 0.28 },
      uHover: { value: 0 },
      uC1: { value: new THREE.Color("#c9a7ff") },
      uC2: { value: new THREE.Color("#ff8fb1") },
      uC3: { value: new THREE.Color("#7de2d1") },
      uGold: { value: new THREE.Color("#e8c27a") },
    }),
    [],
  );

  useFrame((state, delta) => {
    uniforms.uTime.value += delta;
    uniforms.uHover.value = THREE.MathUtils.damp(uniforms.uHover.value, hover.current, 4, delta);
    const p = Math.min(window.scrollY / window.innerHeight, 1.5);
    const g = group.current;
    if (!g) return;
    const baseX = mobile ? 0 : 1.7;
    g.position.x = THREE.MathUtils.damp(g.position.x, baseX + state.pointer.x * 0.25 - p * (mobile ? 0 : 1.2), 3, delta);
    g.position.y = THREE.MathUtils.damp(g.position.y, (mobile ? 1.45 : 0) + state.pointer.y * 0.2 + p * 2.2, 3, delta);
    const s = (mobile ? 0.62 : 1) - p * 0.3;
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, s, 3, delta));
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, state.pointer.x * 0.5 + p * 2.5, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * 0.4 + p, 3, delta);
    if (mesh.current) mesh.current.rotation.z += delta * 0.08;
  });

  return (
    <group ref={group}>
      <mesh
        ref={mesh}
        onPointerOver={() => (hover.current = 1)}
        onPointerOut={() => (hover.current = 0)}
      >
        <icosahedronGeometry args={[1.35, mobile ? 48 : 96]} />
        <shaderMaterial vertexShader={blobVertex} fragmentShader={blobFragment} uniforms={uniforms} />
      </mesh>
    </group>
  );
}

function GlassOrbs({ quality }: { quality: boolean }) {
  const orbs: Array<{ pos: [number, number, number]; r: number; speed: number }> = [
    { pos: [-2.6, 1.3, -0.5], r: 0.32, speed: 1.2 },
    { pos: [3.6, -1.4, 0.4], r: 0.45, speed: 1.6 },
    { pos: [-1.4, -1.8, 0.8], r: 0.22, speed: 2 },
    { pos: [0.6, 2.1, -1], r: 0.18, speed: 1.4 },
  ];
  return (
    <>
      {orbs.map((o, i) => (
        <Float key={i} speed={o.speed} rotationIntensity={1} floatIntensity={1.5}>
          <mesh position={o.pos}>
            <sphereGeometry args={[o.r, 48, 48]} />
            <meshPhysicalMaterial
              color="#ffffff"
              roughness={0.08}
              metalness={0.15}
              clearcoat={1}
              clearcoatRoughness={0.05}
              iridescence={1}
              iridescenceIOR={1.6}
              envMapIntensity={quality ? 1.4 : 1}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [quality, setQuality] = useState(true);
  const [mobile, setMobile] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setMobile(window.innerWidth < 768);
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (window.innerWidth < 768) setQuality(false);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden>
      <Canvas
        dpr={[1, mobile ? 1.5 : 2]}
        camera={{ position: [0, 0, 6], fov: 40 }}
        frameloop={visible && !reduced ? "always" : "demand"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <PerformanceMonitor onDecline={() => setQuality(false)} />
        <AdaptiveDpr pixelated />
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={2.5} color="#c9a7ff" position={[4, 2, 3]} rotation-y={-Math.PI / 3} scale={[6, 6, 1]} />
          <Lightformer form="rect" intensity={2} color="#ff8fb1" position={[-4, 1, 2]} scale={[4, 2, 1]} />
          <Lightformer form="rect" intensity={1.5} color="#7de2d1" position={[0, -5, 1]} rotation-x={Math.PI / 2} scale={[12, 12, 1]} />
          <Lightformer intensity={4} color="#ffffff" position={[0, 5, -5]} scale={[10, 2, 1]} />
        </Environment>
        <Blob mobile={mobile} />
        <GlassOrbs quality={quality} />
        <Sparkles count={mobile ? 40 : 90} scale={[10, 6, 4]} size={2} speed={0.3} color="#e8c27a" opacity={0.6} />
        {quality && (
          <EffectComposer multisampling={0}>
            <Bloom intensity={0.6} luminanceThreshold={0.6} luminanceSmoothing={0.3} mipmapBlur />
            <Noise opacity={0.03} />
            <Vignette eskil={false} offset={0.2} darkness={0.6} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}

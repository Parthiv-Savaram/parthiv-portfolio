"use client";

import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import type { Group, Mesh } from "three";

function SignatureObject() {
  const group = useRef<Group>(null);
  const core = useRef<Mesh>(null);
  const outer = useRef<Mesh>(null);

  useFrame((state, delta) => {
    const pointer = state.pointer;

    if (group.current) {
      group.current.rotation.y += delta * 0.18;
      group.current.rotation.x += delta * 0.05;
      group.current.position.x = pointer.x * 0.34;
      group.current.position.y = pointer.y * 0.22;
    }

    if (core.current) {
      core.current.rotation.x -= delta * 0.2;
      core.current.rotation.z += delta * 0.16;
    }

    if (outer.current) {
      outer.current.rotation.x = 1.08 + pointer.y * 0.45;
      outer.current.rotation.y += delta * 0.32;
    }
  });

  return (
    <group ref={group}>
      <Float speed={1.25} rotationIntensity={0.4} floatIntensity={0.72}>
        <mesh ref={core} castShadow>
          <icosahedronGeometry args={[1.72, 5]} />
          <MeshDistortMaterial
            color="#67e8f9"
            metalness={0.86}
            roughness={0.18}
            distort={0.2}
            speed={1.45}
            emissive="#083743"
            emissiveIntensity={0.55}
          />
        </mesh>

        <mesh ref={outer} rotation={[1.08, 0.28, 0.1]}>
          <torusGeometry args={[2.28, 0.018, 18, 220]} />
          <meshStandardMaterial
            color="#f4f8ff"
            metalness={0.92}
            roughness={0.16}
            emissive="#67e8f9"
            emissiveIntensity={0.2}
          />
        </mesh>

        <mesh rotation={[0.22, 1.12, -0.22]}>
          <torusGeometry args={[2.94, 0.012, 14, 230]} />
          <meshStandardMaterial
            color="#b6f36d"
            metalness={0.82}
            roughness={0.2}
            emissive="#1d3b1c"
            emissiveIntensity={0.18}
          />
        </mesh>

        <mesh rotation={[-0.62, -0.42, 0.76]}>
          <torusGeometry args={[3.38, 0.01, 14, 240]} />
          <meshStandardMaterial
            color="#a78bfa"
            metalness={0.82}
            roughness={0.24}
            emissive="#171033"
            emissiveIntensity={0.18}
          />
        </mesh>
      </Float>
    </group>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={1.05} />
      <directionalLight position={[4, 5, 7]} intensity={3.1} color="#ffffff" />
      <pointLight position={[-3.5, 1.4, 4]} intensity={7.2} color="#67e8f9" />
      <pointLight position={[3, -2.2, 3]} intensity={4.8} color="#b6f36d" />
    </>
  );
}

export function HeroScene() {
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(103,232,249,0.18),transparent_34rem)]" />
      <Canvas
        camera={{ position: [0, 0, 7.2], fov: 42 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <Lights />
          <SignatureObject />
          <Sparkles
            count={64}
            size={2.8}
            speed={0.25}
            opacity={0.52}
            scale={[7.4, 4.8, 4.4]}
            color="#f4f8ff"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

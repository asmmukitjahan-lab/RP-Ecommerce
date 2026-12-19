"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Sparkles } from "@react-three/drei";
import { useRef } from "react";

function RoyalBag({ offset }) {
  const r = useRef();

  useFrame(({ pointer }, dt) => {
    if (!r.current) return;
    r.current.rotation.y += dt * 0.4;
    r.current.rotation.x +=
      (pointer.y * 0.18 - r.current.rotation.x) * 0.035;
    r.current.position.x +=
      (pointer.x * 0.65 + offset - r.current.position.x) * 0.04;
    r.current.position.y +=
      (pointer.y * 0.35 - r.current.position.y) * 0.04;
  });

  return (
    <Float speed={1.8} rotationIntensity={0.45} floatIntensity={1.2}>
      <group ref={r} position={[offset, 0, 0]} scale={1.1}>
        <RoundedBox args={[2.35, 2.7, 0.68]} radius={0.22} smoothness={8}>
          <meshPhysicalMaterial
            color="#d4af37"
            metalness={1}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.12}
          />
        </RoundedBox>
        <mesh position={[0, 1.42, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.74, 0.075, 18, 96, Math.PI]} />
          <meshPhysicalMaterial color="#f1d27a" metalness={1} roughness={0.2} />
        </mesh>
        <mesh position={[-0.72, 1.26, 0.38]} rotation={[0, 0, -0.1]}>
          <boxGeometry args={[0.16, 0.55, 0.16]} />
          <meshStandardMaterial color="#f1d27a" metalness={0.9} />
        </mesh>
        <mesh position={[0.72, 1.26, 0.38]} rotation={[0, 0, 0.1]}>
          <boxGeometry args={[0.16, 0.55, 0.16]} />
          <meshStandardMaterial color="#f1d27a" metalness={0.9} />
        </mesh>
        <mesh position={[0, -0.1, 0.37]}>
          <circleGeometry args={[0.55, 64]} />
          <meshStandardMaterial color="#060b1f" metalness={0.35} roughness={0.18} />
        </mesh>
        <mesh position={[0, -0.1, 0.383]}>
          <ringGeometry args={[0.42, 0.46, 64]} />
          <meshBasicMaterial color="#f8e6a5" />
        </mesh>
        <mesh position={[0, -0.08, 0.39]}>
          <circleGeometry args={[0.3, 64]} />
          <meshBasicMaterial color="#d4af37" />
        </mesh>
      </group>
    </Float>
  );
}

export default function Hero3D() {
  const small = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <Canvas
      dpr={small ? 1 : [1, 1.5]}
      camera={{ position: [0, 0, 5.8], fov: 48 }}
      gl={{ alpha: true, antialias: true }}
      aria-label="Animated royal 3D object"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 6]} intensity={2.2} color="#fff1bd" />
      <pointLight position={[-4, -2, 3]} intensity={42} color="#687cff" />
      <pointLight position={[4, -2, 2]} intensity={35} color="#d4af37" />
      <RoyalBag offset={small ? 0 : 1.35} />
      <Sparkles
        count={small ? 35 : 110}
        scale={9}
        size={2.5}
        speed={0.35}
        color="#f1d27a"
      />
    </Canvas>
  );
}

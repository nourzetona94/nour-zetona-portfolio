"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

interface HeroCanvasProps {
  isActive: boolean;
  onContextLost?: () => void;
}

interface PointerCoords {
  x: number;
  y: number;
}

interface GeometricCoreProps {
  isActive: boolean;
  pointerRef: MutableRefObject<PointerCoords>;
}

function GeometricCore({ isActive, pointerRef }: GeometricCoreProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const wireRef = useRef<THREE.Mesh | null>(null);
  const ringRef = useRef<THREE.Mesh | null>(null);

  useFrame((_, rawDelta) => {
    if (!isActive || !groupRef.current) return;

    const delta = Math.min(rawDelta, 0.05);
    const targetRotX = -pointerRef.current.y * 0.28;
    const targetRotY = pointerRef.current.x * 0.36;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      Math.min(1, delta * 3.2)
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      Math.min(1, delta * 3.2)
    );

    if (wireRef.current) {
      wireRef.current.rotation.y += delta * 0.16;
      wireRef.current.rotation.z += delta * 0.08;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.22;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Solid dark inner core */}
      <mesh>
        <icosahedronGeometry args={[1.08, 0]} />
        <meshStandardMaterial
          color="#111114"
          roughness={0.35}
          metalness={0.8}
          emissive="#1D4ED8"
          emissiveIntensity={0.14}
          flatShading
        />
      </mesh>

      {/* Outer cobalt wireframe shell */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.38, 1]} />
        <meshBasicMaterial
          color="#3B82F6"
          wireframe
          transparent
          opacity={0.42}
        />
      </mesh>

      {/* Subtle orbital precision ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, -Math.PI / 6, 0]}>
        <torusGeometry args={[1.82, 0.008, 16, 96]} />
        <meshBasicMaterial color="#60A5FA" transparent opacity={0.32} />
      </mesh>
    </group>
  );
}

function createParticlePositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i += 1) {
    const t = (i + 0.5) / count;
    const y = 1 - 2 * t;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const shellRadius = 2.05 + ((Math.sin(i * 12.9898) + 1) * 0.5) * 0.85;

    positions[i * 3] = Math.cos(theta) * radiusAtY * shellRadius;
    positions[i * 3 + 1] = y * shellRadius;
    positions[i * 3 + 2] = Math.sin(theta) * radiusAtY * shellRadius;
  }

  return positions;
}

function ParticleField({ isActive }: { isActive: boolean }) {
  const pointsRef = useRef<THREE.Points | null>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = createParticlePositions(160);
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, rawDelta) => {
    if (!isActive || !pointsRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    pointsRef.current.rotation.y -= delta * 0.05;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color="#60A5FA"
        size={0.028}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}

export function HeroCanvas({ isActive, onContextLost }: HeroCanvasProps) {
  const pointerRef = useRef<PointerCoords>({ x: 0, y: 0 });

  useEffect(() => {
    if (!isActive) return;

    function handlePointerMove(event: PointerEvent) {
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      pointerRef.current.x = (event.clientX / width) * 2 - 1;
      pointerRef.current.y = (event.clientY / height) * 2 - 1;
    }

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [isActive]);

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={isActive ? "always" : "never"}
      camera={{ position: [0, 0, 4.6], fov: 42 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        const handleContextLost = (event: Event) => {
          event.preventDefault();
          onContextLost?.();
        };
        gl.domElement.addEventListener("webglcontextlost", handleContextLost, {
          once: true,
        });
      }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.45} />
      <pointLight position={[3.5, 3.5, 4]} intensity={1.8} color="#3B82F6" />
      <pointLight position={[-3.5, -2.5, -2]} intensity={0.75} color="#60A5FA" />

      <Float
        speed={isActive ? 1.4 : 0}
        rotationIntensity={isActive ? 0.18 : 0}
        floatIntensity={isActive ? 0.24 : 0}
      >
        <GeometricCore isActive={isActive} pointerRef={pointerRef} />
      </Float>

      <ParticleField isActive={isActive} />
    </Canvas>
  );
}

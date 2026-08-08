import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Stars, PerspectiveCamera } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function AbstractShape() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.x = state.clock.getElapsedTime() * -0.1;
      wireframeRef.current.rotation.y = state.clock.getElapsedTime() * -0.2;
    }
  });

  return (
    <group>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[2, 0]} />
          <meshStandardMaterial
            color="#2563eb"
            roughness={0.1}
            metalness={0.8}
            envMapIntensity={2}
          />
        </mesh>

        <mesh ref={wireframeRef} scale={1.2}>
          <icosahedronGeometry args={[2, 1]} />
          <meshStandardMaterial
            color="#3b82f6"
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>
      </Float>
    </group>
  );
}

function FloatingNodes() {
  return (
    <group>
      {Array.from({ length: 15 }).map((_, i) => (
        <Float
          key={i}
          speed={1.5}
          rotationIntensity={1}
          floatIntensity={2}
          position={[
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10 - 2,
          ]}
        >
          <mesh scale={Math.random() * 0.3 + 0.1}>
            <octahedronGeometry />
            <meshStandardMaterial
              color={Math.random() > 0.5 ? "#60a5fa" : "#3b82f6"}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export function Hero3DScene() {
  return (
    <div className="h-[400px] w-full sm:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden shadow-lift ring-1 ring-primary-foreground/10 bg-navy-deep/50 relative">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={45} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#3b82f6" />
        <pointLight position={[0, 0, 0]} intensity={2} color="#60a5fa" distance={10} />

        <Stars radius={50} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />

        <AbstractShape />
        <FloatingNodes />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2 + 0.2}
          minPolarAngle={Math.PI / 2 - 0.2}
        />
      </Canvas>
    </div>
  );
}

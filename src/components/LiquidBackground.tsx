import { useRef, memo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float, Environment } from "@react-three/drei";
import * as THREE from "three";

const BackgroundShapes = () => {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (meshRef.current) {
      // Smooth interpolation for mouse reactive movement
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, state.mouse.y * 0.1, 0.05);
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, state.mouse.x * 0.1, 0.05);
    }
  });

  return (
    <>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh ref={meshRef} position={[3, 2, -5]}>
          <sphereGeometry args={[2, 64, 64]} />
          <MeshDistortMaterial
            color="#00F2FF"
            speed={2}
            distort={0.4}
            radius={1}
            roughness={0}
            metalness={1}
            transparent
            opacity={0.05}
          />
        </mesh>
      </Float>
      
      <Float speed={3} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[-4, -2, -6]}>
          <sphereGeometry args={[1.5, 64, 64]} />
          <MeshDistortMaterial
            color="#8B5CF6"
            speed={3}
            distort={0.5}
            radius={1}
            roughness={0}
            metalness={1}
            transparent
            opacity={0.03}
          />
        </mesh>
      </Float>
    </>
  );
};

export const LiquidBackground = memo(() => {
  return (
    <div className="fixed inset-0 -z-10 bg-[#050506] dark:bg-[#050506] light:bg-[#F0EDE9] transition-colors duration-500">
      <Canvas 
        camera={{ position: [0, 0, 5], fov: 75 }}
        dpr={[1, 1.5]} // Limit pixel ratio for mobile performance
        performance={{ min: 0.5 }}
        gl={{ antialias: false, powerPreference: "high-performance" }} // WebGL optimizations
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00F2FF" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#8B5CF6" />
        <BackgroundShapes />
        <Environment preset="night" />
      </Canvas>
    </div>
  );
});

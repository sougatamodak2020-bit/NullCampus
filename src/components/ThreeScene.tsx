import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef, useMemo } from "react";
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Float, Stars, Sparkles } from "@react-three/drei";
import TeacherModel from "./TeacherModel";
import Web3Icons from "./Web3Icons";
import * as THREE from "three";

function BackgroundElements() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 1000;
  
  const particles = useMemo(() => {
    const temp = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
       temp[i * 3] = (Math.random() - 0.5) * 15;
       temp[i * 3 + 1] = (Math.random() - 0.5) * 15;
       temp[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return temp;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      pointsRef.current.rotation.x = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute 
          attach="attributes-position"
          count={count}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#D4AF37" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function FloatingShapes() {
  return (
    <>
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <mesh position={[2.5, 1.5, -2]}>
          <octahedronGeometry args={[0.4]} />
          <meshStandardMaterial color="#D4AF37" wireframe emissive="#D4AF37" emissiveIntensity={0.5} />
        </mesh>
      </Float>
      <Float speed={1.5} rotationIntensity={1} floatIntensity={1.2}>
        <mesh position={[-3, -1, -1]}>
          <boxGeometry args={[0.2, 0.2, 0.2]} />
          <meshStandardMaterial color="#4A1C1C" wireframe emissive="#4A1C1C" emissiveIntensity={0.8} />
        </mesh>
      </Float>
      
      {/* Central Pedestal / Platform */}
      <group position={[0, -2, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.8, 2, 64]} />
          <meshStandardMaterial color="#D4AF37" transparent opacity={0.2} emissive="#D4AF37" emissiveIntensity={2} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
          <ringGeometry args={[1.5, 1.55, 64]} />
          <meshStandardMaterial color="#D4AF37" transparent opacity={0.1} />
        </mesh>
        <Sparkles count={20} scale={[4, 1, 4]} size={3} speed={0.4} color="#D4AF37" />
      </group>
    </>
  );
}

export default function ThreeScene() {
  return (
    <div className="w-full h-full min-h-[500px] relative">
      <div className="absolute inset-0 z-0">
        <Canvas shadows dpr={[1, 2]} gl={{ antialias: true }}>
          <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={35} />
          <ambientLight intensity={0.4} />
          <spotLight position={[10, 10, 10]} angle={0.2} penumbra={1} intensity={3} castShadow color="#ffffff" />
          <pointLight position={[-5, -5, -5]} intensity={2} color="#4A1C1C" />
          <pointLight position={[5, 5, 0]} intensity={1} color="#D4AF37" />
          
          <Suspense fallback={null}>
            <BackgroundElements />
            <FloatingShapes />
            <Sparkles count={50} scale={10} size={2} speed={0.5} opacity={0.2} color="#D4AF37" />
            
            <Environment preset="city" />
            <ContactShadows position={[0, -1.8, 0]} opacity={0.4} scale={12} blur={3} far={4} color="#000000" />
          </Suspense>

          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            minPolarAngle={Math.PI / 2.8}
            maxPolarAngle={Math.PI / 1.6}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Canvas>
      </div>

      <div className="absolute inset-0 z-[5] pointer-events-none">
        <Web3Icons />
      </div>

      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <TeacherModel />
      </div>
    </div>
  );
}

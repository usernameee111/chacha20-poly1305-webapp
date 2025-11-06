import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, RoundedBox, Center } from "@react-three/drei";
import * as THREE from "three";

interface BlockProps {
  position: [number, number, number];
  color: string;
  label?: string;
}

const Block = ({ position, color }: BlockProps) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group position={position}>
      <RoundedBox ref={meshRef} args={[1, 1, 1]} radius={0.05} smoothness={4}>
        <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />
      </RoundedBox>
    </group>
  );
};

const Scene = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#9945ff" />

      <Block position={[-2, 0, 0]} color="#00ffff" />
      <Block position={[0, 0, 0]} color="#9945ff" />
      <Block position={[2, 0, 0]} color="#00ffff" />

      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
    </>
  );
};

const CryptoBlock3D = () => {
  return (
    <div className="w-full h-[400px] rounded-xl overflow-hidden border border-border/50 bg-card">
      <Canvas camera={{ position: [0, 2, 5], fov: 50 }}>
        <Scene />
      </Canvas>
    </div>
  );
};

export default CryptoBlock3D;

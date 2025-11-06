import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";

interface Block {
  position: [number, number, number];
  color: string;
  label: string;
}

const AnimatedBlock = ({ position, color, label, delay }: { position: [number, number, number]; color: string; label: string; delay: number }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current && groupRef.current) {
      const time = state.clock.getElapsedTime();
      const offset = Math.sin(time * 2 + delay) * 0.1;
      groupRef.current.position.y = position[1] + offset;
      meshRef.current.rotation.y = time * 0.5;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh ref={meshRef} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />
      </mesh>
      <Text
        position={[0, 1.2, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
};

const Arrow = ({ start, end }: { start: [number, number, number]; end: [number, number, number] }) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current && ref.current.material instanceof THREE.MeshStandardMaterial) {
      const time = state.clock.getElapsedTime();
      ref.current.material.opacity = 0.5 + Math.sin(time * 3) * 0.3;
    }
  });

  const direction = new THREE.Vector3(end[0] - start[0], end[1] - start[1], end[2] - start[2]);
  const length = direction.length();
  direction.normalize();

  const midpoint: [number, number, number] = [
    (start[0] + end[0]) / 2,
    (start[1] + end[1]) / 2,
    (start[2] + end[2]) / 2,
  ];

  return (
    <mesh ref={ref} position={midpoint}>
      <cylinderGeometry args={[0.05, 0.05, length, 8]} />
      <meshStandardMaterial color="#06b6d4" transparent opacity={0.7} />
    </mesh>
  );
};

const DataflowVisualization = () => {
  return (
    <div className="w-full h-[600px] bg-muted/30 rounded-lg overflow-hidden">
      <Canvas camera={{ position: [8, 6, 8], fov: 50 }} shadows>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        <AnimatedBlock position={[-4, 0, 0]} color="#8b5cf6" label="Plaintext" delay={0} />
        <AnimatedBlock position={[-1, 2, 0]} color="#06b6d4" label="Key" delay={0.5} />
        <AnimatedBlock position={[2, 0, 0]} color="#10b981" label="Encrypt" delay={1} />
        <AnimatedBlock position={[5, 0, 0]} color="#f59e0b" label="Ciphertext" delay={1.5} />
        <AnimatedBlock position={[2, -2, 0]} color="#ef4444" label="Tag" delay={2} />

        <Arrow start={[-4, 0, 0]} end={[2, 0, 0]} />
        <Arrow start={[-1, 2, 0]} end={[2, 0, 0]} />
        <Arrow start={[2, 0, 0]} end={[5, 0, 0]} />
        <Arrow start={[2, 0, 0]} end={[2, -2, 0]} />

        <OrbitControls enableZoom={true} enablePan={true} />
        <gridHelper args={[20, 20, "#333", "#111"]} />
      </Canvas>
    </div>
  );
};

export default DataflowVisualization;

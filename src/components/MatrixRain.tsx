import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

interface MatrixRainProps {
  isActive: boolean;
}

const MatrixRain = ({ isActive }: MatrixRainProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const characters = "01ABCDEFabcdef";
  const columns = 8;
  const drops = useRef<number[]>(Array(columns).fill(0));

  useFrame((state) => {
    if (!groupRef.current || !isActive) return;
    
    const time = state.clock.getElapsedTime();
    if (time % 0.1 < 0.05) {
      drops.current = drops.current.map(drop => drop > 15 ? 0 : drop + 0.5);
    }
  });

  if (!isActive) return null;

  return (
    <group ref={groupRef}>
      {Array.from({ length: columns }).map((_, col) => (
        <group key={col} position={[-6 + col * 1.8, 5, -2]}>
          {Array.from({ length: 15 }).map((_, row) => (
            <Text
              key={row}
              position={[0, -row * 0.5, 0]}
              fontSize={0.3}
              color={row < drops.current[col] ? "#00ff00" : "#003300"}
              anchorX="center"
              anchorY="middle"
            >
              {characters[Math.floor(Math.random() * characters.length)]}
            </Text>
          ))}
        </group>
      ))}
    </group>
  );
};

export default MatrixRain;

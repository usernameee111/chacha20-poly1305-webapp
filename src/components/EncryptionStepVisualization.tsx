import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";
import { EncryptionStep } from "@/hooks/useEncryptionSteps";

const AnimatedBlock = ({ 
  position, 
  color, 
  label, 
  isActive 
}: { 
  position: [number, number, number]; 
  color: string; 
  label: string; 
  isActive: boolean;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current && groupRef.current && isActive) {
      const time = state.clock.getElapsedTime();
      meshRef.current.rotation.y = time * 0.5;
      groupRef.current.position.y = position[1] + Math.sin(time * 3) * 0.1;
      
      if (meshRef.current.material instanceof THREE.MeshStandardMaterial) {
        meshRef.current.material.emissiveIntensity = 0.5 + Math.sin(time * 4) * 0.3;
      }
    } else if (meshRef.current && !isActive) {
      meshRef.current.rotation.y = 0;
      if (groupRef.current) {
        groupRef.current.position.y = position[1];
      }
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh ref={meshRef} castShadow>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshStandardMaterial 
          color={isActive ? color : "#4b5563"} 
          metalness={0.5} 
          roughness={0.3}
          emissive={isActive ? color : "#000000"}
          emissiveIntensity={isActive ? 0.5 : 0}
        />
      </mesh>
      <Text
        position={[0, 1.5, 0]}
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

const Arrow = ({ 
  start, 
  end, 
  isActive 
}: { 
  start: [number, number, number]; 
  end: [number, number, number];
  isActive: boolean;
}) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current && ref.current.material instanceof THREE.MeshStandardMaterial) {
      if (isActive) {
        const time = state.clock.getElapsedTime();
        ref.current.material.opacity = 0.5 + Math.sin(time * 3) * 0.3;
      } else {
        ref.current.material.opacity = 0.2;
      }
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
      <meshStandardMaterial 
        color={isActive ? "#06b6d4" : "#4b5563"} 
        transparent 
        opacity={0.7} 
      />
    </mesh>
  );
};

interface EncryptionStepVisualizationProps {
  step: EncryptionStep | null;
}

const EncryptionStepVisualization = ({ step }: EncryptionStepVisualizationProps) => {
  if (!step) {
    return (
      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
        Start encryption to see visualization
      </div>
    );
  }

  const getBlockPositions = (operation: string) => {
    switch (operation) {
      case 'xor':
        return {
          blocks: [
            { pos: [-3, 0, 0] as [number, number, number], color: "#8b5cf6", label: "Input", active: true },
            { pos: [0, 0, 0] as [number, number, number], color: "#06b6d4", label: "XOR", active: true },
            { pos: [3, 0, 0] as [number, number, number], color: "#10b981", label: "Output", active: true }
          ],
          arrows: [
            { start: [-3, 0, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], active: true },
            { start: [0, 0, 0] as [number, number, number], end: [3, 0, 0] as [number, number, number], active: true }
          ]
        };
      case 'mix':
        return {
          blocks: [
            { pos: [-3, 1, 0] as [number, number, number], color: "#06b6d4", label: "Key", active: true },
            { pos: [-3, -1, 0] as [number, number, number], color: "#f59e0b", label: "Counter", active: true },
            { pos: [0, 0, 0] as [number, number, number], color: "#8b5cf6", label: "Mix", active: true },
            { pos: [3, 0, 0] as [number, number, number], color: "#10b981", label: "Keystream", active: true }
          ],
          arrows: [
            { start: [-3, 1, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], active: true },
            { start: [-3, -1, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], active: true },
            { start: [0, 0, 0] as [number, number, number], end: [3, 0, 0] as [number, number, number], active: true }
          ]
        };
      case 'increment':
        return {
          blocks: [
            { pos: [-2, 0, 0] as [number, number, number], color: "#f59e0b", label: "Counter", active: true },
            { pos: [2, 0, 0] as [number, number, number], color: "#10b981", label: "Next", active: true }
          ],
          arrows: [
            { start: [-2, 0, 0] as [number, number, number], end: [2, 0, 0] as [number, number, number], active: true }
          ]
        };
      case 'tag':
        return {
          blocks: [
            { pos: [-3, 0, 0] as [number, number, number], color: "#10b981", label: "Data", active: true },
            { pos: [0, 0, 0] as [number, number, number], color: "#8b5cf6", label: "Hash", active: true },
            { pos: [3, 0, 0] as [number, number, number], color: "#ef4444", label: "Tag", active: true }
          ],
          arrows: [
            { start: [-3, 0, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], active: true },
            { start: [0, 0, 0] as [number, number, number], end: [3, 0, 0] as [number, number, number], active: true }
          ]
        };
      default:
        return {
          blocks: [
            { pos: [0, 0, 0] as [number, number, number], color: "#06b6d4", label: "Ready", active: true }
          ],
          arrows: []
        };
    }
  };

  const { blocks, arrows } = getBlockPositions(step.operation);

  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 3, 8], fov: 50 }} shadows>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        {blocks.map((block, idx) => (
          <AnimatedBlock 
            key={idx}
            position={block.pos}
            color={block.color}
            label={block.label}
            isActive={block.active}
          />
        ))}

        {arrows.map((arrow, idx) => (
          <Arrow 
            key={idx}
            start={arrow.start}
            end={arrow.end}
            isActive={arrow.active}
          />
        ))}

        <OrbitControls enableZoom={true} enablePan={true} />
        <gridHelper args={[20, 20, "#333", "#111"]} />
      </Canvas>
    </div>
  );
};

export default EncryptionStepVisualization;

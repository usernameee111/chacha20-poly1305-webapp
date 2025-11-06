import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";
import { EncryptionStep } from "@/hooks/useEncryptionSteps";
import ParticleEffect from "./ParticleEffect";
import MatrixRain from "./MatrixRain";

const AnimatedBlock = ({ 
  position, 
  color, 
  label, 
  isActive,
  sublabel 
}: { 
  position: [number, number, number]; 
  color: string; 
  label: string; 
  isActive: boolean;
  sublabel?: string;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current && groupRef.current && isActive) {
      const time = state.clock.getElapsedTime();
      meshRef.current.rotation.y = time * 0.5;
      meshRef.current.rotation.x = Math.sin(time * 0.3) * 0.1;
      groupRef.current.position.y = position[1] + Math.sin(time * 3) * 0.15;
      
      if (meshRef.current.material instanceof THREE.MeshStandardMaterial) {
        meshRef.current.material.emissiveIntensity = 0.6 + Math.sin(time * 4) * 0.4;
      }
    } else if (meshRef.current && !isActive) {
      meshRef.current.rotation.y = 0;
      meshRef.current.rotation.x = 0;
      if (groupRef.current) {
        groupRef.current.position.y = position[1];
      }
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Main block */}
      <mesh ref={meshRef} castShadow receiveShadow>
        <boxGeometry args={[1.4, 1.4, 1.4]} />
        <meshStandardMaterial 
          color={isActive ? color : "#374151"} 
          metalness={0.7} 
          roughness={0.2}
          emissive={isActive ? color : "#000000"}
          emissiveIntensity={isActive ? 0.6 : 0}
        />
      </mesh>
      
      {/* Wireframe overlay */}
      {isActive && (
        <mesh>
          <boxGeometry args={[1.42, 1.42, 1.42]} />
          <meshBasicMaterial color={color} wireframe opacity={0.3} transparent />
        </mesh>
      )}
      
      {/* Label */}
      <Text
        position={[0, 1.8, 0]}
        fontSize={0.35}
        color={isActive ? "#ffffff" : "#9ca3af"}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000000"
      >
        {label}
      </Text>
      
      {/* Sublabel */}
      {sublabel && isActive && (
        <Text
          position={[0, -1.8, 0]}
          fontSize={0.2}
          color="#9ca3af"
          anchorX="center"
          anchorY="middle"
        >
          {sublabel}
        </Text>
      )}
      
      {/* Corner spheres for active blocks */}
      {isActive && (
        <>
          <mesh position={[0.7, 0.7, 0.7]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} />
          </mesh>
          <mesh position={[-0.7, 0.7, 0.7]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} />
          </mesh>
          <mesh position={[0.7, -0.7, 0.7]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} />
          </mesh>
          <mesh position={[-0.7, -0.7, 0.7]}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} />
          </mesh>
        </>
      )}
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
  const coneRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current && ref.current.material instanceof THREE.MeshStandardMaterial) {
      if (isActive) {
        const time = state.clock.getElapsedTime();
        ref.current.material.opacity = 0.6 + Math.sin(time * 3) * 0.3;
        if (coneRef.current && coneRef.current.material instanceof THREE.MeshStandardMaterial) {
          coneRef.current.material.opacity = 0.8 + Math.sin(time * 3) * 0.2;
        }
      } else {
        ref.current.material.opacity = 0.15;
        if (coneRef.current && coneRef.current.material instanceof THREE.MeshStandardMaterial) {
          coneRef.current.material.opacity = 0.15;
        }
      }
    }
  });

  const direction = new THREE.Vector3(end[0] - start[0], end[1] - start[1], end[2] - start[2]);
  const length = direction.length() - 0.5;
  direction.normalize();

  const midpoint: [number, number, number] = [
    (start[0] + end[0]) / 2,
    (start[1] + end[1]) / 2,
    (start[2] + end[2]) / 2,
  ];
  
  const arrowTip: [number, number, number] = [
    end[0] - direction.x * 0.3,
    end[1] - direction.y * 0.3,
    end[2] - direction.z * 0.3,
  ];

  const angle = Math.atan2(direction.x, direction.z);

  return (
    <group>
      {/* Arrow shaft */}
      <mesh ref={ref} position={midpoint}>
        <cylinderGeometry args={[0.06, 0.06, length, 12]} />
        <meshStandardMaterial 
          color={isActive ? "#06b6d4" : "#4b5563"} 
          transparent 
          opacity={0.7}
          emissive={isActive ? "#06b6d4" : "#000000"}
          emissiveIntensity={isActive ? 0.3 : 0}
        />
      </mesh>
      
      {/* Arrow head */}
      <mesh ref={coneRef} position={arrowTip} rotation={[Math.PI / 2, 0, angle]}>
        <coneGeometry args={[0.15, 0.3, 12]} />
        <meshStandardMaterial 
          color={isActive ? "#06b6d4" : "#4b5563"}
          transparent
          opacity={0.8}
          emissive={isActive ? "#06b6d4" : "#000000"}
          emissiveIntensity={isActive ? 0.5 : 0}
        />
      </mesh>
    </group>
  );
};

interface EncryptionStepVisualizationProps {
  step: EncryptionStep | null;
}

// Scene content separated to prevent Canvas recreation
const SceneContent = ({ step }: { step: EncryptionStep }) => {
  const getBlockPositions = (operation: string, stepId: number) => {
    const commonColors = {
      input: "#8b5cf6",
      key: "#06b6d4",
      counter: "#f59e0b",
      process: "#ec4899",
      output: "#10b981",
      tag: "#ef4444",
      verify: "#8b5cf6"
    };

    switch (operation) {
      case 'scan':
        return {
          blocks: [
            { pos: [-2, 0, 0] as [number, number, number], color: commonColors.verify, label: "SCAN", sublabel: "Analyzing", active: true }
          ],
          arrows: [],
          particles: []
        };
      
      case 'transform':
        return {
          blocks: [
            { pos: [-3, 0, 0] as [number, number, number], color: commonColors.input, label: "Input", sublabel: step.inputData.substring(0, 6), active: true },
            { pos: [0, 0, 0] as [number, number, number], color: commonColors.process, label: "Transform", sublabel: "Processing", active: true },
            { pos: [3, 0, 0] as [number, number, number], color: commonColors.output, label: "Output", sublabel: step.outputData.substring(0, 6), active: true }
          ],
          arrows: [
            { start: [-3, 0, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], active: true },
            { start: [0, 0, 0] as [number, number, number], end: [3, 0, 0] as [number, number, number], active: true }
          ],
          particles: [
            { start: [-3, 0, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], color: commonColors.input },
            { start: [0, 0, 0] as [number, number, number], end: [3, 0, 0] as [number, number, number], color: commonColors.output }
          ]
        };
      
      case 'xor':
        return {
          blocks: [
            { pos: [-3.5, 1, 0] as [number, number, number], color: commonColors.input, label: "Data", sublabel: "Block", active: true },
            { pos: [-3.5, -1, 0] as [number, number, number], color: commonColors.key, label: "Stream", sublabel: "Key", active: true },
            { pos: [0, 0, 0] as [number, number, number], color: commonColors.process, label: "XOR", sublabel: "⊕", active: true },
            { pos: [3.5, 0, 0] as [number, number, number], color: commonColors.output, label: "Result", sublabel: "Encrypted", active: true }
          ],
          arrows: [
            { start: [-3.5, 1, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], active: true },
            { start: [-3.5, -1, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], active: true },
            { start: [0, 0, 0] as [number, number, number], end: [3.5, 0, 0] as [number, number, number], active: true }
          ],
          particles: [
            { start: [-3.5, 1, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], color: commonColors.input },
            { start: [-3.5, -1, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], color: commonColors.key },
            { start: [0, 0, 0] as [number, number, number], end: [3.5, 0, 0] as [number, number, number], color: commonColors.output }
          ]
        };
      
      case 'mix':
        return {
          blocks: [
            { pos: [-4, 1.5, 0] as [number, number, number], color: commonColors.key, label: "Key", sublabel: "256-bit", active: true },
            { pos: [-4, -1.5, 0] as [number, number, number], color: commonColors.counter, label: "Counter", sublabel: `0x${stepId.toString(16).padStart(2, '0')}`, active: true },
            { pos: [0, 0, 0] as [number, number, number], color: commonColors.process, label: "ChaCha20", sublabel: "Mixer", active: true },
            { pos: [4, 0, 0] as [number, number, number], color: commonColors.output, label: "Keystream", sublabel: "Generated", active: true }
          ],
          arrows: [
            { start: [-4, 1.5, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], active: true },
            { start: [-4, -1.5, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], active: true },
            { start: [0, 0, 0] as [number, number, number], end: [4, 0, 0] as [number, number, number], active: true }
          ],
          particles: [
            { start: [-4, 1.5, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], color: commonColors.key },
            { start: [-4, -1.5, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], color: commonColors.counter },
            { start: [0, 0, 0] as [number, number, number], end: [4, 0, 0] as [number, number, number], color: commonColors.output }
          ]
        };
      
      case 'increment':
        return {
          blocks: [
            { pos: [-2.5, 0, 0] as [number, number, number], color: commonColors.counter, label: "Counter", sublabel: `0x${(stepId - 1).toString(16).padStart(2, '0')}`, active: true },
            { pos: [0, 0, 0] as [number, number, number], color: commonColors.process, label: "+1", sublabel: "Inc", active: true },
            { pos: [2.5, 0, 0] as [number, number, number], color: commonColors.counter, label: "Counter", sublabel: `0x${stepId.toString(16).padStart(2, '0')}`, active: true }
          ],
          arrows: [
            { start: [-2.5, 0, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], active: true },
            { start: [0, 0, 0] as [number, number, number], end: [2.5, 0, 0] as [number, number, number], active: true }
          ],
          particles: [
            { start: [-2.5, 0, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], color: commonColors.counter },
            { start: [0, 0, 0] as [number, number, number], end: [2.5, 0, 0] as [number, number, number], color: commonColors.counter }
          ]
        };
      
      case 'tag':
      case 'hash':
        return {
          blocks: [
            { pos: [-3.5, 0, 0] as [number, number, number], color: commonColors.output, label: "Data", sublabel: "Ciphertext", active: true },
            { pos: [0, 0, 0] as [number, number, number], color: commonColors.process, label: "Poly1305", sublabel: "MAC", active: true },
            { pos: [3.5, 0, 0] as [number, number, number], color: commonColors.tag, label: "Tag", sublabel: "128-bit", active: true }
          ],
          arrows: [
            { start: [-3.5, 0, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], active: true },
            { start: [0, 0, 0] as [number, number, number], end: [3.5, 0, 0] as [number, number, number], active: true }
          ],
          particles: [
            { start: [-3.5, 0, 0] as [number, number, number], end: [0, 0, 0] as [number, number, number], color: commonColors.output },
            { start: [0, 0, 0] as [number, number, number], end: [3.5, 0, 0] as [number, number, number], color: commonColors.tag }
          ]
        };
      
      case 'finalize':
        return {
          blocks: [
            { pos: [-4, 0, 0] as [number, number, number], color: commonColors.output, label: "Ciphertext", sublabel: "Encrypted", active: true },
            { pos: [-1, 0, 0] as [number, number, number], color: commonColors.tag, label: "Tag", sublabel: "Auth", active: true },
            { pos: [2.5, 0, 0] as [number, number, number], color: "#10b981", label: "Complete", sublabel: "✓ Done", active: true }
          ],
          arrows: [
            { start: [-4, 0, 0] as [number, number, number], end: [2.5, 0, 0] as [number, number, number], active: true },
            { start: [-1, 0, 0] as [number, number, number], end: [2.5, 0, 0] as [number, number, number], active: true }
          ],
          particles: [
            { start: [-4, 0, 0] as [number, number, number], end: [2.5, 0, 0] as [number, number, number], color: commonColors.output },
            { start: [-1, 0, 0] as [number, number, number], end: [2.5, 0, 0] as [number, number, number], color: commonColors.tag }
          ]
        };
      
      default:
        return {
          blocks: [
            { pos: [0, 0, 0] as [number, number, number], color: commonColors.verify, label: "Processing", sublabel: "...", active: true }
          ],
          arrows: [],
          particles: []
        };
    }
  };

  const { blocks, arrows, particles } = useMemo(
    () => getBlockPositions(step.operation, step.id),
    [step.operation, step.id]
  );

  return (
    <>
      <color attach="background" args={['#0a0a0a']} />
      
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1.2} castShadow />
      <pointLight position={[-10, -10, -10]} intensity={0.6} />
      <pointLight position={[0, 5, 5]} intensity={0.8} color="#06b6d4" />

      <MatrixRain isActive={step.operation === 'scan' || step.operation === 'hash'} />

      {blocks.map((block, idx) => (
        <AnimatedBlock 
          key={`block-${idx}`}
          position={block.pos}
          color={block.color}
          label={block.label}
          sublabel={block.sublabel}
          isActive={block.active}
        />
      ))}

      {arrows.map((arrow, idx) => (
        <Arrow 
          key={`arrow-${idx}`}
          start={arrow.start}
          end={arrow.end}
          isActive={arrow.active}
        />
      ))}

      {particles.map((particle, idx) => (
        <ParticleEffect
          key={`particle-${idx}`}
          startPosition={particle.start}
          endPosition={particle.end}
          color={particle.color}
          isActive={true}
          count={15}
          speed={0.8}
        />
      ))}

      <OrbitControls 
        enableZoom={true} 
        enablePan={true}
        maxDistance={15}
        minDistance={5}
      />
      <gridHelper args={[25, 25, "#1a1a1a", "#0a0a0a"]} />
      
      {/* Fog for depth */}
      <fog attach="fog" args={['#0a0a0a', 10, 25]} />
    </>
  );
};

const EncryptionStepVisualizationEnhanced = ({ step }: EncryptionStepVisualizationProps) => {
  if (!step) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground bg-background">
        <div className="text-4xl sm:text-6xl mb-4">🔐</div>
        <p className="text-base sm:text-lg">Start encryption to see detailed visualization</p>
        <p className="text-xs sm:text-sm mt-2 opacity-60">16-step process with hacking sounds</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <Canvas 
        camera={{ position: [0, 4, 10], fov: 50 }} 
        shadows
        gl={{ 
          preserveDrawingBuffer: true,
          antialias: true,
          alpha: false,
          powerPreference: "high-performance"
        }}
      >
        <SceneContent step={step} />
      </Canvas>
    </div>
  );
};

export default EncryptionStepVisualizationEnhanced;

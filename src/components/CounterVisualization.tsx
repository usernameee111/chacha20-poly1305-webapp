import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";
import { Button } from "./ui/button";
import { Play, Pause, RotateCcw } from "lucide-react";

const Counter = ({ position, value, isActive }: { position: [number, number, number]; value: number; isActive: boolean }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current && groupRef.current) {
      if (isActive) {
        const time = state.clock.getElapsedTime();
        meshRef.current.rotation.y = time * 2;
        groupRef.current.scale.setScalar(1 + Math.sin(time * 5) * 0.15);
      } else {
        groupRef.current.scale.setScalar(1);
      }
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh ref={meshRef} castShadow>
        <cylinderGeometry args={[0.8, 0.8, 0.3, 32]} />
        <meshStandardMaterial 
          color={isActive ? "#06b6d4" : "#4b5563"}
          metalness={0.6}
          roughness={0.3}
          emissive={isActive ? "#06b6d4" : "#000000"}
          emissiveIntensity={isActive ? 0.5 : 0}
        />
      </mesh>
      <Text
        position={[0, 0, 0.2]}
        fontSize={0.5}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {value}
      </Text>
      <Text
        position={[0, -1.5, 0]}
        fontSize={0.25}
        color="#9ca3af"
        anchorX="center"
        anchorY="middle"
      >
        Counter
      </Text>
    </group>
  );
};

const NonceBlock = ({ position }: { position: [number, number, number] }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef} castShadow>
        <octahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial 
          color="#8b5cf6"
          metalness={0.5}
          roughness={0.3}
          emissive="#8b5cf6"
          emissiveIntensity={0.3}
        />
      </mesh>
      <Text
        position={[0, -1.5, 0]}
        fontSize={0.25}
        color="#9ca3af"
        anchorX="center"
        anchorY="middle"
      >
        Nonce (IV)
      </Text>
    </group>
  );
};

const CounterScene = ({ counter }: { counter: number }) => {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1} castShadow />
      <pointLight position={[-10, 10, -10]} intensity={0.5} />

      <NonceBlock position={[-4, 0, 0]} />
      
      {[0, 1, 2, 3, 4].map((i) => (
        <Counter 
          key={i}
          position={[i * 2 - 2, 0, 3]} 
          value={i}
          isActive={i === counter}
        />
      ))}

      <OrbitControls enableZoom={true} enablePan={true} />
      <gridHelper args={[20, 20, "#333", "#111"]} />
    </>
  );
};

const CounterVisualization = () => {
  const [counter, setCounter] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCounter((prev) => (prev + 1) % 5);
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const reset = () => {
    setCounter(0);
    setIsPlaying(false);
  };

  return (
    <div className="w-full space-y-4">
      <div className="w-full h-[600px] bg-muted/30 rounded-lg overflow-hidden">
        <Canvas camera={{ position: [0, 5, 8], fov: 50 }} shadows>
          <CounterScene counter={counter} />
        </Canvas>
      </div>
      <div className="flex items-center justify-center gap-4">
        <Button onClick={() => setIsPlaying(!isPlaying)} className="gap-2">
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {isPlaying ? "Pause" : "Play"}
        </Button>
        <Button onClick={reset} variant="outline" className="gap-2">
          <RotateCcw className="h-4 w-4" />
          Reset
        </Button>
        <div className="text-sm text-muted-foreground">
          Counter: {counter}
        </div>
      </div>
    </div>
  );
};

export default CounterVisualization;

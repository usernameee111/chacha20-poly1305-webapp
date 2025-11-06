import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, Line } from "@react-three/drei";
import * as THREE from "three";
import { Button } from "./ui/button";
import { Play, Pause, RotateCcw } from "lucide-react";

const HashBlock = ({ position, value, isActive }: { position: [number, number, number]; value: string; isActive: boolean }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      if (isActive) {
        const time = state.clock.getElapsedTime();
        meshRef.current.position.y = position[1] + Math.sin(time * 4) * 0.2;
      } else {
        meshRef.current.position.y = position[1];
      }
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef} castShadow>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial 
          color={isActive ? "#10b981" : "#6b7280"}
          metalness={0.6}
          roughness={0.3}
          emissive={isActive ? "#10b981" : "#000000"}
          emissiveIntensity={isActive ? 0.4 : 0}
        />
      </mesh>
      <Text
        position={[0, 1, 0]}
        fontSize={0.25}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {value}
      </Text>
    </group>
  );
};

const TagResult = ({ position, step }: { position: [number, number, number]; step: number }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current && step === 4) {
      const time = state.clock.getElapsedTime();
      meshRef.current.rotation.y = time;
      meshRef.current.scale.setScalar(1 + Math.sin(time * 2) * 0.1);
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef} castShadow>
        <torusGeometry args={[0.8, 0.3, 16, 32]} />
        <meshStandardMaterial 
          color="#f59e0b"
          metalness={0.7}
          roughness={0.2}
          emissive="#f59e0b"
          emissiveIntensity={step === 4 ? 0.5 : 0}
        />
      </mesh>
      <Text
        position={[0, 0, 0]}
        fontSize={0.4}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        TAG
      </Text>
    </group>
  );
};

const AuthTagScene = ({ step }: { step: number }) => {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1} castShadow />
      <spotLight position={[0, 10, 0]} intensity={0.5} angle={0.5} />

      <HashBlock position={[-4, 2, 0]} value="Block 1" isActive={step >= 1} />
      <HashBlock position={[-2, 2, 0]} value="Block 2" isActive={step >= 2} />
      <HashBlock position={[0, 2, 0]} value="Block 3" isActive={step >= 3} />
      <HashBlock position={[2, 2, 0]} value="Block 4" isActive={step >= 3} />

      <TagResult position={[0, -2, 0]} step={step} />

      {step >= 1 && <Line points={[[-4, 2, 0], [0, -2, 0]]} color="#06b6d4" lineWidth={2} />}
      {step >= 2 && <Line points={[[-2, 2, 0], [0, -2, 0]]} color="#06b6d4" lineWidth={2} />}
      {step >= 3 && <Line points={[[0, 2, 0], [0, -2, 0]]} color="#06b6d4" lineWidth={2} />}
      {step >= 3 && <Line points={[[2, 2, 0], [0, -2, 0]]} color="#06b6d4" lineWidth={2} />}

      <OrbitControls enableZoom={true} enablePan={true} />
      <gridHelper args={[20, 20, "#333", "#111"]} />
    </>
  );
};

const AuthTagVisualization = () => {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setStep((prev) => (prev < 4 ? prev + 1 : prev));
    }, 1200);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const reset = () => {
    setStep(0);
    setIsPlaying(false);
  };

  return (
    <div className="w-full space-y-4">
      <div className="w-full h-[600px] bg-muted/30 rounded-lg overflow-hidden">
        <Canvas camera={{ position: [0, 5, 10], fov: 50 }} shadows>
          <AuthTagScene step={step} />
        </Canvas>
      </div>
      <div className="flex items-center justify-center gap-4">
        <Button onClick={() => setIsPlaying(!isPlaying)} className="gap-2" disabled={step === 4}>
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {isPlaying ? "Pause" : "Play"}
        </Button>
        <Button onClick={reset} variant="outline" className="gap-2">
          <RotateCcw className="h-4 w-4" />
          Reset
        </Button>
        <div className="text-sm text-muted-foreground">
          Step {step} of 4
        </div>
      </div>
    </div>
  );
};

export default AuthTagVisualization;

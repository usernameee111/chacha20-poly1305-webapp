import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";
import { Button } from "./ui/button";
import { Play, Pause } from "lucide-react";

const RoundBlock = ({ position, round, isActive }: { position: [number, number, number]; round: number; isActive: boolean }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current && isActive) {
      const time = state.clock.getElapsedTime();
      meshRef.current.rotation.x = time * 0.5;
      meshRef.current.rotation.y = time * 0.7;
      meshRef.current.scale.setScalar(1 + Math.sin(time * 3) * 0.1);
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial 
          color={isActive ? "#06b6d4" : "#4b5563"} 
          metalness={0.5} 
          roughness={0.3}
          emissive={isActive ? "#06b6d4" : "#000000"}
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
        {`Round ${round}`}
      </Text>
    </group>
  );
};

const BlockCipherScene = ({ currentRound }: { currentRound: number }) => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} castShadow />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />

      {[0, 1, 2, 3, 4].map((round) => (
        <RoundBlock 
          key={round}
          position={[round * 2.5 - 5, 0, 0]} 
          round={round + 1}
          isActive={round === currentRound}
        />
      ))}

      <OrbitControls enableZoom={true} enablePan={true} />
      <gridHelper args={[20, 20, "#333", "#111"]} />
    </>
  );
};

const BlockCipherVisualization = () => {
  const [currentRound, setCurrentRound] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentRound((prev) => (prev + 1) % 5);
    }, 1500);

    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full space-y-4">
      <div className="w-full h-[600px] bg-muted/30 rounded-lg overflow-hidden">
        <Canvas camera={{ position: [0, 5, 12], fov: 50 }} shadows>
          <BlockCipherScene currentRound={currentRound} />
        </Canvas>
      </div>
      <div className="flex items-center justify-center gap-4">
        <Button onClick={() => setIsPlaying(!isPlaying)} className="gap-2">
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {isPlaying ? "Pause" : "Play"}
        </Button>
        <div className="text-sm text-muted-foreground">
          Round {currentRound + 1} of 5
        </div>
      </div>
    </div>
  );
};

export default BlockCipherVisualization;

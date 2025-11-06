import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleEffectProps {
  count?: number;
  color?: string;
  speed?: number;
  startPosition: [number, number, number];
  endPosition: [number, number, number];
  isActive: boolean;
}

const ParticleEffect = ({ 
  count = 20, 
  color = "#06b6d4", 
  speed = 1,
  startPosition,
  endPosition,
  isActive 
}: ParticleEffectProps) => {
  const particlesRef = useRef<THREE.Points>(null);
  const progressRef = useRef(0);

  useFrame((state, delta) => {
    if (!particlesRef.current || !isActive) return;

    progressRef.current += delta * speed;
    if (progressRef.current > 1) {
      progressRef.current = 0;
    }

    const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const particleProgress = (progressRef.current + (i / count)) % 1;
      
      positions[i3] = THREE.MathUtils.lerp(startPosition[0], endPosition[0], particleProgress);
      positions[i3 + 1] = THREE.MathUtils.lerp(startPosition[1], endPosition[1], particleProgress) + 
        Math.sin(state.clock.elapsedTime * 2 + i) * 0.1;
      positions[i3 + 2] = THREE.MathUtils.lerp(startPosition[2], endPosition[2], particleProgress);
    }
    
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  const particlesGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  
  for (let i = 0; i < count; i++) {
    positions[i * 3] = startPosition[0];
    positions[i * 3 + 1] = startPosition[1];
    positions[i * 3 + 2] = startPosition[2];
  }
  
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  return (
    <points ref={particlesRef}>
      <bufferGeometry attach="geometry" {...particlesGeometry} />
      <pointsMaterial 
        attach="material" 
        color={color} 
        size={0.08} 
        transparent 
        opacity={isActive ? 0.8 : 0.2}
        sizeAttenuation 
      />
    </points>
  );
};

export default ParticleEffect;

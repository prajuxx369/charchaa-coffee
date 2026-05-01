"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Center, Float, PresentationControls } from "@react-three/drei";
import * as THREE from "three";

export default function CoffeeCup3D() {
  const cupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (cupRef.current) {
      cupRef.current.rotation.y += 0.005;
    }
  });

  return (
    <PresentationControls global rotation={[0, -Math.PI / 4, 0]} polar={[-0.2, 0.2]} azimuth={[-Math.PI / 4, Math.PI / 4]}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <group ref={cupRef} position={[0, -1, 0]}>
          {/* Cup Body */}
          <mesh castShadow receiveShadow position={[0, 1, 0]}>
            <cylinderGeometry args={[1.2, 0.9, 2, 32]} />
            <meshStandardMaterial color="#EFE4D0" roughness={0.3} metalness={0.1} />
          </mesh>
          
          {/* Cup Handle */}
          <mesh castShadow receiveShadow position={[1.2, 1, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <torusGeometry args={[0.5, 0.15, 16, 32, Math.PI]} />
            <meshStandardMaterial color="#EFE4D0" roughness={0.3} metalness={0.1} />
          </mesh>

          {/* Coffee Liquid */}
          <mesh position={[0, 1.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.15, 32]} />
            <meshStandardMaterial color="#5A3825" roughness={0.1} metalness={0.8} />
          </mesh>

          {/* Saucer */}
          <mesh castShadow receiveShadow position={[0, 0, 0]}>
            <cylinderGeometry args={[2, 1.5, 0.2, 32]} />
            <meshStandardMaterial color="#EFE4D0" roughness={0.3} metalness={0.1} />
          </mesh>
          
          {/* Saucer Indentation */}
          <mesh position={[0, 0.11, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.2, 32]} />
            <meshStandardMaterial color="#D9CBB0" roughness={0.5} />
          </mesh>
        </group>
      </Float>
    </PresentationControls>
  );
}

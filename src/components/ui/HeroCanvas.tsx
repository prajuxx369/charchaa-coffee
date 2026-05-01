"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, SoftShadows } from "@react-three/drei";
import CoffeeCup3D from "./CoffeeCup3D";
import { Suspense } from "react";

export default function HeroCanvas() {
  return (
    <div className="w-full h-[50vh] lg:h-full relative">
      <Canvas shadows camera={{ position: [0, 2, 6], fov: 45 }}>
        <SoftShadows size={20} samples={10} focus={0.5} />
        <ambientLight intensity={0.5} />
        <directionalLight 
          castShadow 
          position={[5, 10, 5]} 
          intensity={1.5} 
          shadow-mapSize={1024}
        />
        <directionalLight position={[-5, 5, -5]} intensity={0.5} />
        
        <Suspense fallback={null}>
          <CoffeeCup3D />
          <Environment preset="apartment" />
        </Suspense>
      </Canvas>
    </div>
  );
}

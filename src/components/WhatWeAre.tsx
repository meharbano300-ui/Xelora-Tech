import React, { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, Environment, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

// --- CONFIGURATION ---
const CUBE_COUNT = 200;
const ASSEMBLE_TIME = 2.5;
const EXPLODE_TIME = 1.5;
const WAIT_TIME = 2.0;

const HouseStructure = () => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const temp = [];
    const spacing = 0.65;

    for (let i = 0; i < CUBE_COUNT; i++) {
      let targetPos = new THREE.Vector3();

      // HOUSE BASE
      if (i < 125) {
        const x = (i % 5) - 2;
        const y = Math.floor(i / 25);
        const z = Math.floor((i % 25) / 5) - 2;

        targetPos.set(
          x * spacing,
          y * spacing,
          z * spacing
        );
      } else {
        // ROOF
        const roofIndex = i - 125;
        const level = Math.floor(roofIndex / 15);
        const shrink = 1 - (level * 0.25);

        const row = ((roofIndex % 5) - 2) * shrink;
        const col = (Math.floor((roofIndex % 15) / 5) - 1) * shrink;

        targetPos.set(
          row * spacing,
          (5 * spacing) + (level * spacing),
          col * spacing
        );
      }

      const scatterPos = new THREE.Vector3(
        (Math.random() - 0.3) * 7,
        (Math.random() - 0.3) * 7,
        (Math.random() - 0.3) * 7
      );

      const color = i % 2 === 0 ? '#facc15' : '#60a5fa';

      temp.push({
        targetPos,
        scatterPos,
        color: new THREE.Color(color),
      });
    }

    return temp;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    const cycle =
      time % (ASSEMBLE_TIME + WAIT_TIME + EXPLODE_TIME);

    let factor = 0;

    if (cycle < ASSEMBLE_TIME) {
      factor = THREE.MathUtils.smoothstep(
        cycle / ASSEMBLE_TIME,
        0,
        1
      );
    } else if (cycle < ASSEMBLE_TIME + WAIT_TIME) {
      factor = 1;
    } else {
      const t =
        (cycle - (ASSEMBLE_TIME + WAIT_TIME)) /
        EXPLODE_TIME;

      factor = 1 - THREE.MathUtils.smoothstep(t, 0, 1);
    }

    particles.forEach((p, i) => {
      const currentPos = new THREE.Vector3().lerpVectors(
        p.scatterPos,
        p.targetPos,
        factor
      );

      dummy.position.copy(currentPos);

      dummy.rotation.x =
        (1 - factor) * i * 0.05 + time * 0.2;

      dummy.rotation.y =
        (1 - factor) * i * 0.05;

      dummy.updateMatrix();

      meshRef.current?.setMatrixAt(i, dummy.matrix);
      meshRef.current?.setColorAt(i, p.color);
    });

    if (meshRef.current) {
      meshRef.current.instanceMatrix.needsUpdate = true;

      if (meshRef.current.instanceColor) {
        meshRef.current.instanceColor.needsUpdate = true;
      }
    }
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[null, null, CUBE_COUNT]}
    >
      <boxGeometry args={[0.55, 0.55, 0.55]} />
      <meshStandardMaterial
        metalness={0.8}
        roughness={0.1}
      />
    </instancedMesh>
  );
};

const GoldenFloatingCubes = () => {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y =
        state.clock.getElapsedTime() * 0.1;

      group.current.position.y =
        Math.sin(state.clock.getElapsedTime()) * 0.5;
    }
  });

  return (
    <group ref={group}>
      {Array.from({ length: 50 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.4) * 40,
            (Math.random() - 0.4) * 40,
            (Math.random() - 0.4) * 20,
          ]}
        >
          <boxGeometry args={[0.2, 0.2, 0.2]} />

          <meshStandardMaterial
            color="#facc15"
            emissive="#facc15"
            emissiveIntensity={0.5}
            transparent
            opacity={0.2}
          />
        </mesh>
      ))}
    </group>
  );
};

const WhatWeAre = () => {
  return (
    <section className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col lg:block">
      
      {/* 3D BACKGROUND / OVERLAY */}
      <div className="absolute inset-0 z-0 h-[100vh] lg:h-full">
        <Canvas shadows gl={{ antialias: true }}>
          
          <PerspectiveCamera
            makeDefault
            position={[0, 4, 22]}
            fov={40}
          />

          <Stars
            radius={120}
            depth={50}
            count={2500}
            factor={4}
            saturation={0}
            fade
            speed={1.5}
          />

          <ambientLight intensity={0.5} />

          <pointLight
            position={[10, 15, 10]}
            intensity={4}
            color="#facc15"
          />

          <pointLight
            position={[-10, -10, -10]}
            intensity={2}
            color="#60a5fa"
          />

          <Suspense fallback={null}>

            {/* RESPONSIVE POSITIONING FOR MOBILE (CENTER) VS DESKTOP (RIGHT) */}
            <group
              position={window.innerWidth < 1024 ? [0, -3, 0] : [8, 0.1, 0]} 
              rotation={[0, -Math.PI / 5, 0]}
              scale={window.innerWidth < 1024 ? 1.1 : 1.5} 
            >
              <HouseStructure />
            </group>

            <GoldenFloatingCubes />
          </Suspense>

          <Environment preset="night" />
        </Canvas>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 container mx-auto min-h-screen flex items-center px-6 md:px-24">
        
        <div className="w-full flex flex-col lg:flex-row items-center">
          
          <div className="w-full lg:w-[55%] text-center lg:text-left mt-20 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1,
                ease: 'circOut',
              }}
            >
              <p className="text-[#facc15] font-mono tracking-[0.4em] mb-4 text-[10px] font-bold uppercase flex items-center justify-center lg:justify-start gap-2">
                <span className="w-8 h-[1px] bg-[#facc15]"></span>
                Automation & AI Scale
              </p>

              <h1 className="text-white text-5xl md:text-6xl lg:text-[85px] font-black leading-[0.85] tracking-tighter mb-12">
                AI WITH NO <br />

                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#facc15] via-white to-gray-500 animate-pulse">
                  RESTRICTIONS
                </span> 
              </h1>

              <div className="flex flex-wrap gap-4 md:gap-8 items-center justify-center lg:justify-start mt-12 pointer-events-auto">
  
                <button className="relative group overflow-hidden font-sans uppercase tracking-widest text-[10px] md:text-[12px] font-medium text-black px-8 md:px-12 py-4 md:py-5 transition-all duration-300 transform hover:scale-105 active:scale-95"
                  style={{
                    borderRadius: '50px 0px 50px 0px', 
                    background: 'linear-gradient(135deg, #FFB900 0%, #D89C00 100%)', 
                    boxShadow: '0px 4px 20px rgba(216, 156, 0, 0.4)', 
                  }}
                >
                  <span className="relative z-10 block" style={{ textShadow: '0px 1px 0px rgba(255,255,255,0.3)' }}>
                    GET STARTED
                  </span>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                </button>

                <button className="relative group overflow-hidden font-sans uppercase tracking-widest text-[10px] md:text-[12px] font-medium text-[#FFB900] px-8 md:px-12 py-4 md:py-5 transition-all duration-300 hover:border-[#FFB900]"
                  style={{
                    borderRadius: '50px 0px 50px 0px', 
                    border: '1.5px solid rgba(255, 185, 0, 0.5)', 
                    boxShadow: '0px 0px 15px rgba(255, 185, 0, 0.3)', 
                  }}
                >
                  <span className="relative z-10 transition-all duration-300 group-hover:drop-shadow-[0_0_5px_#FFB900]">
                    EXPLORE TECH
                  </span>
                  <div className="absolute inset-0 bg-[#FFB900]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md"></div>
                  <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#FFB900] rounded-full blur-sm opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>

              </div>
            </motion.div>
          </div>

          {/* This spacer keeps the layout correct on desktop and allows the house to be seen below on mobile */}
          <div className="w-full h-[40vh] lg:h-auto lg:w-[45%]" />
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-full pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_4px,3px_100%] opacity-20" />
    </section>
  );
};

export default WhatWeAre;
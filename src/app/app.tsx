'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, shaderMaterial, Sparkles } from '@react-three/drei'
import Model from '@/components/Landing'
import * as THREE from 'three';
import GlowRevealBox from '@/components/GlowBox'
import React, { useRef } from 'react'

type AppProps = {
  scale?: number[]
  size?: number
}




export const App: React.FC<AppProps> = ({
   scale = Array.from({ length: 50 }, () => 0.5 + Math.random() * 4),
}) => (
  <Canvas camera={{ fov: 45, position: [-4, 2, -4] }}>
    <Sparkles count={scale.length} size={5} color={'lightgreen'} position={[0, -0.5, 0]} scale={[4, 1.5, 4]} speed={0.6} />
    <Sparkles count={scale.length} size={5} color={'lightgreen'} position={[0, -0.5, 0]} scale={[12, 8, 12]} speed={0.3} />
    <Sparkles count={200} size={5} color={'lightgreen'} position={[0, 0, 0]} scale={[0.3, 3, 0.3]} speed={0.8} />
    <GlowRevealBox />
    <ambientLight intensity={0.5} />
    {/* <Model /> */}
    <OrbitControls />
  </Canvas>
)

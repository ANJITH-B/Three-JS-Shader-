// GlowRevealBox.tsx
import * as THREE from "three";
import { extend, useFrame } from "@react-three/fiber";
import { Edges, Plane, shaderMaterial } from "@react-three/drei";
import { useRef } from "react";
import { Line2 } from "@react-three/drei";

// Create the custom shader material
const GlowRevealMaterial = shaderMaterial(
  {
    uTime: 0,
    uColor: new THREE.Color("white"),
  },
  // vertex shader
  `
  varying vec3 vPosition;
  void main() {
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
  `,
  // fragment shader
  `
  uniform float uTime;
  uniform vec3 uColor;
  varying vec3 vPosition;

  void main() {
    float band = smoothstep(uTime - 0.2, uTime, vPosition.y) * 
                 (1.0 - smoothstep(uTime, uTime + 0.2, vPosition.y));
                 
    vec3 wireColor = vec3(0.2);
    vec3 baseColor = mix(wireColor, uColor, band);
    gl_FragColor = vec4(baseColor, 1.0);
  }
  `
);

extend({ GlowRevealMaterial });

export default function GlowRevealBox() {
  const materialRef = useRef();

  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uTime = Math.sin(clock.getElapsedTime() * 0.5) * 2.0;
    }
  });

  return (
    <>
      <mesh>
        <boxGeometry args={[.5, 3, .5]} />
        <Edges  
        scale={1.01} // slightly bigger to float outside
        threshold={20}  renderOrder={1}
        color="lightgreen"
        />

        <glowRevealMaterial ref={materialRef} wireframe />
      </mesh>
      <mesh>
        {/* <planeGeometry args={[10, 10]} /> */}
        <meshBasicMaterial
          color="white"
          side={THREE.DoubleSide}
          transparent
          opacity={0.5}/>
      </mesh>
    </>
  );
}

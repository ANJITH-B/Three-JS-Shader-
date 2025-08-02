'use client'

import { useRef, useEffect, useState, JSX } from 'react'
import { Color, ShaderMaterial, Mesh } from 'three'
import { useFrame, extend } from '@react-three/fiber'
import { useGLTF, useTexture } from '@react-three/drei'
import { GLTF } from 'three-stdlib'

type GLTFResult = GLTF & {
  nodes: {
    portalCircle: Mesh
    lampLightL: Mesh
    lampLightR: Mesh
    baked: Mesh
  }
}

type PortalMaterialImpl = ShaderMaterial & {
  uTime: number
  uColorStart: Color
  uColorEnd: Color
}

export default function Model(props: JSX.IntrinsicElements['group']) {
  const bakedTexture = useTexture('/baked-02.jpeg')
  // const { nodes } = useGLTF('/portal-2.glb') as GLTFResult
 const { nodes } = useGLTF('/portal-2.glb') as unknown as GLTFResult


  const materialRef = useRef<PortalMaterialImpl>(null!)
  const [fragmentShader, setFragmentShader] = useState<string>('')

  useEffect(() => {
    fetch('/shaders/portal.frag.glsl')
      .then(res => res.text())
      .then(setFragmentShader)
  }, [])

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.uTime += delta
    }
  })

  if (!fragmentShader) return null // wait until shader is loaded

  const PortalMaterial = new ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColorStart: { value: new Color('hotpink') },
      uColorEnd: { value: new Color('white') }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vec4 modelPosition = modelMatrix * vec4(position, 1.0);
        vec4 viewPosition = viewMatrix * modelPosition;
        vec4 projectionPosition = projectionMatrix * viewPosition;
        gl_Position = projectionPosition;
        vUv = uv;
      }
    `,
    fragmentShader,
    transparent: true
  })

  return (
    <group {...props} dispose={null}>
      <mesh
        geometry={nodes.portalCircle.geometry}
        position={[0, 0.78, 1.6]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={PortalMaterial}
        ref={materialRef as any}
      />

      <mesh
        geometry={nodes.lampLightL.geometry}
        material-color="#f0bf94"
        position={[0.89, 1.07, -0.14]}
        scale={[0.07, 0.11, 0.07]}
      />
      <mesh
        geometry={nodes.lampLightR.geometry}
        material-color="#f0bf94"
        position={[-0.98, 1.07, -0.14]}
        scale={[-0.07, 0.11, 0.07]}
      />
      <mesh
        geometry={nodes.baked.geometry}
        position={[0.9, 0.34, -1.47]}
        rotation={[0, 0.14, 0]}
      >
        <meshBasicMaterial map={bakedTexture} map-flipY={false} />
      </mesh>
    </group>
  )
}



import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { dustVertex, dustFragment } from './shaders'

const COUNT = 380

// Ambient dust drifting through the whole scene. Motion happens entirely in
// the vertex shader, so the geometry is uploaded once and never touched again.
export default function FloatingParticles({ fx, theme }) {
  const matRef = useRef()
  const { positions, sizes, phases, speeds } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3)
    const sizes = new Float32Array(COUNT)
    const phases = new Float32Array(COUNT)
    const speeds = new Float32Array(COUNT)
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.4) * 13
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8
      positions[i * 3 + 2] = -5 + Math.random() * 7
      sizes[i] = 0.16 + Math.random() * 0.4
      phases[i] = Math.random() * Math.PI * 2
      speeds[i] = 0.1 + Math.random() * 0.5
    }
    return { positions, sizes, phases, speeds }
  }, [])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uOpacity: { value: 0 },
    uColorA: { value: new THREE.Color('#4ADE80') },
    uColorB: { value: new THREE.Color('#22D3EE') },
  }), [])

  useFrame((state) => {
    const u = matRef.current?.uniforms
    if (!u) return
    u.uTime.value = state.clock.elapsedTime
    const target = fx.particles * (theme === 'light' ? 0.3 : 0.6) * (1 - fx.scroll * 0.5)
    u.uOpacity.value += (target - u.uOpacity.value) * 0.05
  })

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
        <bufferAttribute attach="attributes-aSpeed" args={[speeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        vertexShader={dustVertex}
        fragmentShader={dustFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

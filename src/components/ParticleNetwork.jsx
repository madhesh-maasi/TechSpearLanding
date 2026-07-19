import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useReducedMotion } from '../hooks/useReducedMotion'

function Particles({ count = 200, mouse }) {
  const mesh = useRef()
  const reduced = useReducedMotion()

  const [positions] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const vel = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 5 + Math.random() * 10
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
      vel[i * 3] = (Math.random() - 0.5) * 0.002
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.002
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.002
    }
    return [pos, vel]
  }, [count])

  useFrame((state) => {
    if (!mesh.current || reduced) return
    const positions = mesh.current.geometry.attributes.position.array
    const time = state.clock.elapsedTime

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3] += Math.sin(time * 0.1 + i) * 0.001
      positions[i3 + 1] += Math.cos(time * 0.1 + i * 0.5) * 0.001
      positions[i3 + 2] += Math.sin(time * 0.08 + i * 0.3) * 0.001

      const dx = positions[i3] - mouse.current[0] * 4
      const dy = positions[i3 + 1] - mouse.current[1] * 3
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < 3) {
        const force = (3 - dist) / 3 * 0.02
        positions[i3] += dx * force
        positions[i3 + 1] += dy * force
      }
    }
    mesh.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#4ADE80"
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

function Connections({ count = 200 }) {
  const reduced = useReducedMotion()
  const positionsRef = useRef(new Float32Array(count * 3))

  useEffect(() => {
    const pos = positionsRef.current
    for (let i = 0; i < count; i++) {
      const r = 5 + Math.random() * 10
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
    }
  }, [count])

  useFrame((state) => {
    if (reduced) return
    const pos = positionsRef.current
    const time = state.clock.elapsedTime

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      pos[i3] += Math.sin(time * 0.1 + i) * 0.001
      pos[i3 + 1] += Math.cos(time * 0.1 + i * 0.5) * 0.001
      pos[i3 + 2] += Math.sin(time * 0.08 + i * 0.3) * 0.001
    }
  })

  return null
}

function Scene({ mouse }) {
  useFrame((state) => {
    const group = state.scene.children.find(c => c.isGroup)
    if (group) {
      group.rotation.y += 0.0005
      group.rotation.x = Math.sin(state.clock.elapsedTime * 0.02) * 0.05
    }
  })

  return (
    <group>
      <Particles count={200} mouse={mouse} />
      <Connections count={200} mouse={mouse} />
    </group>
  )
}

export default function ParticleNetwork({ style = {} }) {
  const mouse = useRef([0, 0])
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const handler = (e) => {
      mouse.current = [
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1,
      ]
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [reduced])

  if (reduced) return null

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 0, ...style }}>
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <Scene mouse={mouse} />
      </Canvas>
    </div>
  )
}

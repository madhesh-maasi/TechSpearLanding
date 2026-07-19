import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { beamVertex, beamFragment, packetVertex, packetFragment } from './shaders'

const PACKETS_UP = 42
const PACKETS_DOWN = 26

// Uplink: laptop screen → cloud base. Downlink: cloud → laptop, slightly offset.
const UP = [
  new THREE.Vector3(0.02, 1.05, -0.05),
  new THREE.Vector3(0.12, 1.45, -0.35),
  new THREE.Vector3(0.45, 1.5, -0.7),
  new THREE.Vector3(0.8, 1.62, -0.95),
]
const DOWN = [
  new THREE.Vector3(1.05, 1.68, -0.9),
  new THREE.Vector3(1.1, 1.3, -0.45),
  new THREE.Vector3(0.6, 1.05, -0.1),
  new THREE.Vector3(0.22, 0.95, 0.0),
]

function makePacketAttributes(count, seed) {
  const offsets = new Float32Array(count)
  const sizes = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    offsets[i] = (i / count + Math.sin(i * seed) * 0.02 + 1) % 1
    sizes[i] = 0.18 + ((i * seed * 7.13) % 1) * 0.32
  }
  return { offsets, sizes }
}

function Beam({ points, colorA, colorB, direction, matRef }) {
  const geometry = useMemo(() => {
    const curve = new THREE.CubicBezierCurve3(...points)
    return new THREE.TubeGeometry(curve, 48, 0.016, 6, false)
  }, [points])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uProgress: { value: 0 },
    uDirection: { value: direction },
    uColorA: { value: new THREE.Color(colorA) },
    uColorB: { value: new THREE.Color(colorB) },
  }), [direction, colorA, colorB])

  return (
    <mesh geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={matRef}
        vertexShader={beamVertex}
        fragmentShader={beamFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

function Packets({ points, count, seed, color, speed, matRef }) {
  const { offsets, sizes } = useMemo(() => makePacketAttributes(count, seed), [count, seed])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uProgress: { value: 0 },
    uSpeed: { value: speed },
    uP0: { value: points[0] },
    uP1: { value: points[1] },
    uP2: { value: points[2] },
    uP3: { value: points[3] },
    uColor: { value: new THREE.Color(color) },
  }), [points, color, speed])

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        {/* position attribute is required by three even though the shader ignores it */}
        <bufferAttribute attach="attributes-position" args={[new Float32Array(count * 3), 3]} />
        <bufferAttribute attach="attributes-aOffset" args={[offsets, 1]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        vertexShader={packetVertex}
        fragmentShader={packetFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

export default function ConnectionLines({ fx }) {
  const upBeam = useRef(null)
  const downBeam = useRef(null)
  const upPackets = useRef(null)
  const downPackets = useRef(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const act = fx.activation * (1 - fx.scroll)
    // Uplink establishes first; the return signal answers once it lands
    const up = act
    const down = THREE.MathUtils.smoothstep(act, 0.65, 1)

    const set = (ref, progress) => {
      const u = ref.current?.uniforms
      if (!u) return
      u.uTime.value = t
      u.uProgress.value = progress
    }
    set(upBeam, up)
    set(upPackets, up)
    set(downBeam, down)
    set(downPackets, down)
  })

  return (
    <group>
      <Beam points={UP} colorA="#4ADE80" colorB="#22D3EE" direction={1} matRef={upBeam} />
      <Packets points={UP} count={PACKETS_UP} seed={1.37} color="#4ADE80" speed={0.22} matRef={upPackets} />

      <Beam points={DOWN} colorA="#8B5CF6" colorB="#22D3EE" direction={1} matRef={downBeam} />
      <Packets points={DOWN} count={PACKETS_DOWN} seed={2.71} color="#8B5CF6" speed={0.18} matRef={downPackets} />
    </group>
  )
}

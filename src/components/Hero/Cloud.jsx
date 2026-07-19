import { useMemo, useRef, useLayoutEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import {
  cloudVertex, cloudFragment,
  edgeVertex, edgeFragment,
  glowVertex, glowFragment,
} from './shaders'

const NODE_COUNT = 18
const HALO_COUNT = 260

// Deterministic pseudo-random so the cloud is identical every mount
function rand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

// Cloud silhouette: three overlapping lobes, flattened at the bottom
function makeNodes() {
  const lobes = [
    { c: [0, 0.12, 0], r: 0.62 },
    { c: [-0.62, -0.05, 0.1], r: 0.42 },
    { c: [0.6, -0.02, -0.08], r: 0.46 },
  ]
  const nodes = []
  for (let i = 0; i < NODE_COUNT; i++) {
    const lobe = lobes[i % lobes.length]
    const u = rand(i * 3 + 1) * Math.PI * 2
    const v = Math.acos(2 * rand(i * 3 + 2) - 1)
    const r = lobe.r * (0.35 + 0.65 * rand(i * 3 + 3))
    let y = lobe.c[1] + Math.cos(v) * r * 0.7
    y = Math.max(y, -0.32) // flat-ish base
    nodes.push(new THREE.Vector3(
      lobe.c[0] + Math.sin(v) * Math.cos(u) * r,
      y,
      lobe.c[2] + Math.sin(v) * Math.sin(u) * r * 0.7
    ))
  }
  return nodes
}

export default function Cloud({ fx, theme }) {
  const nodesRef = useRef()
  const nodeMatRef = useRef()
  const groupRef = useRef()
  const haloMatRef = useRef()
  const edgeMatRef = useRef()
  const coreMatRef = useRef()

  const nodes = useMemo(makeNodes, [])

  // Connect nearby nodes into a network
  const edgeData = useMemo(() => {
    const positions = []
    const ts = []
    const phases = []
    let edgeIndex = 0
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 0.62) {
          positions.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z)
          ts.push(0, 1)
          const phase = rand(edgeIndex * 7 + 5)
          phases.push(phase, phase)
          edgeIndex++
        }
      }
    }
    return {
      positions: new Float32Array(positions),
      ts: new Float32Array(ts),
      phases: new Float32Array(phases),
    }
  }, [nodes])

  // Volumetric particle halo scattered around the nodes
  const halo = useMemo(() => {
    const positions = new Float32Array(HALO_COUNT * 3)
    const sizes = new Float32Array(HALO_COUNT)
    const phases = new Float32Array(HALO_COUNT)
    for (let i = 0; i < HALO_COUNT; i++) {
      const n = nodes[Math.floor(rand(i * 5 + 11) * nodes.length)]
      positions[i * 3] = n.x + (rand(i * 5 + 12) - 0.5) * 0.55
      positions[i * 3 + 1] = n.y + (rand(i * 5 + 13) - 0.5) * 0.4
      positions[i * 3 + 2] = n.z + (rand(i * 5 + 14) - 0.5) * 0.5
      sizes[i] = 3 + rand(i * 5 + 15) * 7
      phases[i] = rand(i * 5 + 16) * Math.PI * 2
    }
    return { positions, sizes, phases }
  }, [nodes])

  const haloUniforms = useMemo(() => ({
    uTime: { value: 0 },
    uActivation: { value: 0 },
    uColorA: { value: new THREE.Color('#22D3EE') },
    uColorB: { value: new THREE.Color('#8B5CF6') },
  }), [])

  const edgeUniforms = useMemo(() => ({
    uTime: { value: 0 },
    uActivation: { value: 0 },
    uColor: { value: new THREE.Color('#22D3EE') },
    uPulseColor: { value: new THREE.Color('#4ADE80') },
  }), [])

  const coreUniforms = useMemo(() => ({
    uColor: { value: new THREE.Color('#22D3EE') },
    uIntensity: { value: 0 },
  }), [])

  // Place node instances once
  useLayoutEffect(() => {
    const mesh = nodesRef.current
    if (!mesh) return
    const m = new THREE.Matrix4()
    nodes.forEach((n, i) => {
      m.makeTranslation(n.x, n.y, n.z)
      mesh.setMatrixAt(i, m)
    })
    mesh.instanceMatrix.needsUpdate = true
  }, [nodes])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const act = fx.activation
    const reveal = 1 - Math.pow(1 - fx.reveal, 3)
    const dissolve = 1 - fx.scroll

    const haloU = haloMatRef.current?.uniforms
    if (haloU) {
      haloU.uTime.value = t
      haloU.uActivation.value = act * dissolve * (theme === 'light' ? 0.75 : 1) * reveal
      // idle shimmer even before activation
      if (act < 0.05) haloU.uActivation.value = Math.max(haloU.uActivation.value, 0.04 * reveal * dissolve)
    }

    const edgeU = edgeMatRef.current?.uniforms
    if (edgeU) {
      edgeU.uTime.value = t
      edgeU.uActivation.value = act * dissolve * reveal
    }

    // "AI processing" flare once the connection is fully established
    const processing = THREE.MathUtils.smoothstep(act, 0.75, 1)
    const coreU = coreMatRef.current?.uniforms
    if (coreU) coreU.uIntensity.value = processing * (0.3 + 0.16 * Math.sin(t * 3.2)) * dissolve

    if (nodeMatRef.current) {
      nodeMatRef.current.emissiveIntensity = (0.4 + act * 2.2 + processing * Math.sin(t * 4) * 0.6) * reveal
      nodeMatRef.current.opacity = reveal * dissolve
    }

    if (groupRef.current) {
      // Gentle breathing drift; dissolves upward on scroll
      groupRef.current.position.y = 1.95 + Math.sin(t * 0.45) * 0.06 + fx.scroll * 0.9
      groupRef.current.rotation.y = Math.sin(t * 0.12) * 0.14
      const s = (0.9 + reveal * 0.1) * (1 + processing * 0.03 * Math.sin(t * 3.2))
      groupRef.current.scale.setScalar(s)
    }
  })

  return (
    <group ref={groupRef} position={[0.85, 1.95, -1.0]}>
      {/* Nodes */}
      <instancedMesh ref={nodesRef} args={[undefined, undefined, NODE_COUNT]}>
        <icosahedronGeometry args={[0.042, 1]} />
        <meshStandardMaterial
          ref={nodeMatRef}
          color="#0e2734"
          emissive="#22D3EE"
          emissiveIntensity={0.4}
          metalness={0.2}
          roughness={0.3}
          transparent
        />
      </instancedMesh>

      {/* Network edges with traveling light pulses */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[edgeData.positions, 3]} />
          <bufferAttribute attach="attributes-aT" args={[edgeData.ts, 1]} />
          <bufferAttribute attach="attributes-aPhase" args={[edgeData.phases, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={edgeMatRef}
          vertexShader={edgeVertex}
          fragmentShader={edgeFragment}
          uniforms={edgeUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Volumetric halo */}
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[halo.positions, 3]} />
          <bufferAttribute attach="attributes-aSize" args={[halo.sizes, 1]} />
          <bufferAttribute attach="attributes-aPhase" args={[halo.phases, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={haloMatRef}
          vertexShader={cloudVertex}
          fragmentShader={cloudFragment}
          uniforms={haloUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Core flare — the "AI processing" heartbeat */}
      <mesh>
        <planeGeometry args={[2.4, 1.8]} />
        <shaderMaterial
          ref={coreMatRef}
          vertexShader={glowVertex}
          fragmentShader={glowFragment}
          uniforms={coreUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}

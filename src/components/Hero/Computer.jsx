import { useMemo, useRef, useLayoutEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import {
  screenVertex, screenFragment,
  glowVertex, glowFragment,
  shadowFragment,
} from './shaders'

const KEY_ROWS = 5
const KEY_COLS = 14
const KEY_COUNT = KEY_ROWS * KEY_COLS

// Procedurally-built floating laptop. Floating, hover tilt, screen shader,
// keyboard backlight and rim glow are all driven from fx + hover every frame.
export default function Computer({ fx, mouse, hovered, setHovered }) {
  const groupRef = useRef()
  const keysRef = useRef()
  const keyMatRef = useRef()
  const shadowMatRef = useRef()
  const screenMatRef = useRef()
  const rimMatRef = useRef()
  const hoverAmount = useRef(0)

  const screenUniforms = useMemo(() => ({
    uTime: { value: 0 },
    uActive: { value: 0 },
    uColorA: { value: new THREE.Color('#4ADE80') },
    uColorB: { value: new THREE.Color('#22D3EE') },
    uColorC: { value: new THREE.Color('#8B5CF6') },
  }), [])

  const rimUniforms = useMemo(() => ({
    uColor: { value: new THREE.Color('#22D3EE') },
    uIntensity: { value: 0 },
  }), [])

  const shadowUniforms = useMemo(() => ({ uOpacity: { value: 0.3 } }), [])

  // Lay out the keyboard once
  useLayoutEffect(() => {
    const mesh = keysRef.current
    if (!mesh) return
    const m = new THREE.Matrix4()
    let i = 0
    for (let r = 0; r < KEY_ROWS; r++) {
      for (let c = 0; c < KEY_COLS; c++) {
        const x = (c - (KEY_COLS - 1) / 2) * 0.165
        const z = 0.32 + r * 0.155
        m.makeTranslation(x, 0.008, z)
        mesh.setMatrixAt(i++, m)
      }
    }
    mesh.instanceMatrix.needsUpdate = true
  }, [])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const damp = 1 - Math.pow(0.002, delta)

    hoverAmount.current += ((hovered ? 1 : 0) - hoverAmount.current) * damp * 0.6
    const h = hoverAmount.current
    const reveal = 1 - Math.pow(1 - fx.reveal, 3)

    const group = groupRef.current
    if (group) {
      // Entrance: rise from below while scaling up
      group.position.y = -0.3 + (1 - reveal) * -1.4
      group.scale.setScalar(0.82 * (0.7 + reveal * 0.3))

      // Floating — amplitude grows slightly on hover
      const floatAmp = 0.07 + h * 0.05
      group.position.y += Math.sin(t * 1.1) * floatAmp + Math.cos(t * 0.7) * floatAmp * 0.4

      // Tilt toward the cursor, plus idle sway and a scroll-out turn
      const targetY = -0.32 + mouse.current[0] * (0.1 + h * 0.16) + Math.sin(t * 0.4) * 0.03 + fx.scroll * 0.5
      const targetX = 0.06 - mouse.current[1] * (0.06 + h * 0.1) + Math.cos(t * 0.5) * 0.02
      group.rotation.y += (targetY - group.rotation.y) * damp * 0.4
      group.rotation.x += (targetX - group.rotation.x) * damp * 0.4
      group.rotation.z = Math.sin(t * 0.6) * 0.015
    }

    const screenU = screenMatRef.current?.uniforms
    if (screenU) {
      screenU.uTime.value = t
      screenU.uActive.value = h
    }
    const rimU = rimMatRef.current?.uniforms
    if (rimU) rimU.uIntensity.value = (0.12 + h * 0.75) * reveal

    if (keyMatRef.current) {
      keyMatRef.current.emissiveIntensity = 0.25 + h * 1.1
    }
    if (shadowMatRef.current) {
      // Shadow softens/fades as the laptop floats higher
      const lift = Math.sin(t * 1.1) * 0.5 + 0.5
      shadowMatRef.current.uniforms.uOpacity.value = (0.34 - lift * 0.12) * reveal
    }
  })

  return (
    <group ref={groupRef} position={[0, -0.3, 0]}>
      {/* Enlarged invisible hover zone so the scene reacts when the cursor gets near */}
      <mesh
        visible={false}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true) }}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[2.4, 12, 12]} />
        <meshBasicMaterial />
      </mesh>

      <group>
        {/* ---- Base ---- */}
        <RoundedBox args={[2.7, 0.1, 1.8]} radius={0.045} smoothness={4} position={[0, -0.05, 0.7]}>
          <meshStandardMaterial color="#181825" metalness={0.85} roughness={0.35} />
        </RoundedBox>

        {/* Keyboard — one instanced mesh for all keycaps */}
        <group position={[0, 0, 0]}>
          <instancedMesh ref={keysRef} args={[undefined, undefined, KEY_COUNT]}>
            <boxGeometry args={[0.135, 0.02, 0.125]} />
            <meshStandardMaterial
              ref={keyMatRef}
              color="#232338"
              metalness={0.4}
              roughness={0.5}
              emissive="#22D3EE"
              emissiveIntensity={0.25}
            />
          </instancedMesh>
        </group>

        {/* Trackpad */}
        <RoundedBox args={[0.9, 0.012, 0.42]} radius={0.006} smoothness={2} position={[0, 0.004, 1.32]}>
          <meshStandardMaterial color="#20202f" metalness={0.6} roughness={0.4} />
        </RoundedBox>

        {/* ---- Lid ---- */}
        <group position={[0, 0.78, -0.32]} rotation={[-0.22, 0, 0]}>
          <RoundedBox args={[2.7, 1.72, 0.07]} radius={0.04} smoothness={4}>
            <meshStandardMaterial color="#181825" metalness={0.85} roughness={0.3} />
          </RoundedBox>

          {/* Animated screen */}
          <mesh position={[0, 0, 0.041]}>
            <planeGeometry args={[2.52, 1.56]} />
            <shaderMaterial
              ref={screenMatRef}
              vertexShader={screenVertex}
              fragmentShader={screenFragment}
              uniforms={screenUniforms}
              toneMapped={false}
            />
          </mesh>

          {/* Logo glow on the lid back */}
          <mesh position={[0, 0.1, -0.045]} rotation={[0, Math.PI, 0]}>
            <circleGeometry args={[0.11, 24]} />
            <meshStandardMaterial color="#4ADE80" emissive="#4ADE80" emissiveIntensity={1.6} toneMapped={false} />
          </mesh>

          {/* Rim glow halo behind the lid — brightens on hover, feeds the bloom */}
          <mesh position={[0, 0, -0.09]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[4.4, 3.3]} />
            <shaderMaterial
              ref={rimMatRef}
              vertexShader={glowVertex}
              fragmentShader={glowFragment}
              uniforms={rimUniforms}
              transparent
              depthWrite={false}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>

        {/* Hinge */}
        <mesh position={[0, -0.02, -0.28]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.045, 0.045, 2.5, 16]} />
          <meshStandardMaterial color="#101018" metalness={0.9} roughness={0.25} />
        </mesh>

        {/* Screen light spilling onto the keyboard */}
        <pointLight position={[0, 0.7, 0.7]} intensity={hovered ? 14 : 6} distance={4} decay={2} color="#22D3EE" />
      </group>

      {/* Soft contact shadow floating beneath */}
      <mesh position={[0, -1.15, 0.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.2, 2.6]} />
        <shaderMaterial
          ref={shadowMatRef}
          vertexShader={screenVertex}
          fragmentShader={shadowFragment}
          uniforms={shadowUniforms}
          transparent
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

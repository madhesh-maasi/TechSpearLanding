import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { auroraVertex, auroraFragment } from './shaders'

// Full-scene aurora + neural grid backdrop, rendered on a single large plane
// far behind the content so camera parallax gives it natural depth.
//
// NOTE (R3F v9): the `uniforms` prop is copied onto the material, so runtime
// updates must go through the material ref, not the memoized object.
export default function HeroBackground({ fx, theme }) {
  const matRef = useRef()

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uReveal: { value: 0 },
    uLight: { value: 0 },
    uColorA: { value: new THREE.Color('#4ADE80') },
    uColorB: { value: new THREE.Color('#22D3EE') },
    uColorC: { value: new THREE.Color('#8B5CF6') },
  }), [])

  useFrame((state) => {
    const u = matRef.current?.uniforms
    if (!u) return
    u.uTime.value = state.clock.elapsedTime
    u.uReveal.value = fx.particles * (1 - fx.scroll * 0.6)
    u.uLight.value += ((theme === 'light' ? 1 : 0) - u.uLight.value) * 0.08
  })

  return (
    <mesh position={[0.5, 0.3, -7]} renderOrder={-1}>
      <planeGeometry args={[36, 19]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={auroraVertex}
        fragmentShader={auroraFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  )
}

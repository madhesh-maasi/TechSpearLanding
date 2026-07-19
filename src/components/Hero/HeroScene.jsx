import { Suspense } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import Computer from './Computer'
import Cloud from './Cloud'
import ConnectionLines from './ConnectionLines'
import FloatingParticles from './FloatingParticles'
import HeroBackground from './HeroBackground'
import HeroLighting from './HeroLighting'
import HeroCamera from './HeroCamera'

// Laptop + cloud + data streams live in one anchored group placed in the
// right half of the viewport (or centered low on narrow screens).
function FocusGroup({ fx, mouse, hovered, setHovered, theme }) {
  const { viewport } = useThree()
  const wide = viewport.width > 7.5
  // Narrow screens: center under the stacked text (0.9 matches the camera's
  // look-at x so the group lands mid-screen)
  const anchorX = wide ? Math.min(2.55, viewport.width * 0.235) : 0.55
  const anchorY = wide ? 0 : -1.75
  const scale = wide ? 1 : 0.62

  return (
    <group position={[anchorX, anchorY, 0]} scale={scale}>
      <Computer fx={fx} mouse={mouse} hovered={hovered} setHovered={setHovered} />
      <Cloud fx={fx} theme={theme} />
      <ConnectionLines fx={fx} />
    </group>
  )
}

export default function HeroScene({ fx, mouse, hovered, setHovered, theme, eventSource }) {
  return (
    <Canvas
      camera={{ position: [0, 0.7, 10.6], fov: 38 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      eventSource={eventSource}
      eventPrefix="client"
      style={{ width: '100%', height: '100%', background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <HeroCamera fx={fx} mouse={mouse} />
        <HeroLighting />
        <HeroBackground fx={fx} theme={theme} />
        <FloatingParticles fx={fx} theme={theme} />
        <FocusGroup fx={fx} mouse={mouse} hovered={hovered} setHovered={setHovered} theme={theme} />
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur intensity={theme === 'light' ? 0.45 : 0.9} luminanceThreshold={0.22} luminanceSmoothing={0.75} />
          <Vignette eskil={false} offset={0.28} darkness={theme === 'light' ? 0.12 : 0.5} />
        </EffectComposer>
      </Suspense>
    </Canvas>
  )
}

import { useRef, useState, useMemo, useCallback } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Text, Html } from '@react-three/drei'
import * as THREE from 'three'
import { TECHNOLOGIES } from '../data/siteData'
import { useReducedMotion } from '../hooks/useReducedMotion'

const CATEGORY_ORDER = ['Frontend', 'Mobile', 'Language', 'Backend', 'API', 'Database', 'Cloud', 'DevOps', 'AI/ML']

const catGrouped = TECHNOLOGIES.reduce((acc, t) => {
  if (!acc[t.category]) acc[t.category] = []
  acc[t.category].push(t)
  return acc
}, {})

function getPositions() {
  const result = []
  CATEGORY_ORDER.forEach((cat, ci) => {
    const techs = catGrouped[cat]
    if (!techs) return
    const radius = 3 + ci * 0.5
    const yBase = (ci - (CATEGORY_ORDER.length - 1) / 2) * 1.0
    const angleOffset = (ci / CATEGORY_ORDER.length) * Math.PI * 2
    techs.forEach((tech, ti) => {
      const angle = angleOffset + (ti / techs.length) * Math.PI * 2
      result.push({
        ...tech,
        x: Math.cos(angle) * radius,
        y: yBase,
        z: Math.sin(angle) * radius,
        angle,
        radius,
        catIndex: ci,
        techIndex: ti,
        techTotal: techs.length,
      })
    })
  })
  return result
}

const POSITIONS = getPositions()

function RingPath({ radius, y, color }) {
  const pts = useMemo(() => {
    const arr = []
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2
      arr.push(new THREE.Vector3(Math.cos(a) * radius, y, Math.sin(a) * radius))
    }
    return arr
  }, [radius, y])

  return (
    <line>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={pts.length}
          array={new Float32Array(pts.flatMap((p) => [p.x, p.y, p.z]))}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color={color} transparent opacity={0.08} />
    </line>
  )
}

function ConnectionLines({ items }) {
  const pairs = useMemo(() => {
    const p = []
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        p.push([items[i], items[j]])
      }
    }
    return p
  }, [items])

  return (
    <group>
      {pairs.map(([a, b], i) => {
        const midX = (a.x + b.x) / 2
        const midY = (a.y + b.y) / 2
        const midZ = (a.z + b.z) / 2
        const pts = [
          new THREE.Vector3(a.x, a.y, a.z),
          new THREE.Vector3(midX, midY + 0.5, midZ),
          new THREE.Vector3(b.x, b.y, b.z),
        ]
        const curve = new THREE.QuadraticBezierCurve3(pts[0], pts[1], pts[2])
        const curvePts = curve.getPoints(20)
        return (
          <line key={i}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={curvePts.length}
                array={new Float32Array(curvePts.flatMap((p) => [p.x, p.y, p.z]))}
                itemSize={3}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#4ADE80" transparent opacity={0.06} />
          </line>
        )
      })}
    </group>
  )
}

function CameraController({ target, selected }) {
  const { camera } = useThree()
  const defaultPos = useMemo(() => new THREE.Vector3(0, 0, 10), [])

  useFrame(() => {
    if (target && selected !== null) {
      const t = new THREE.Vector3(target.x * 1.8, target.y * 1.8, target.z * 1.8 + 4)
      camera.position.lerp(t, 0.06)
      camera.lookAt(0, 0, 0)
    } else {
      camera.position.lerp(defaultPos, 0.03)
      camera.lookAt(0, 0, 0)
    }
  })

  return null
}

function BackgroundParticles() {
  const count = 400
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 8 + Math.random() * 6
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.cos(phi) * 0.6
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    }
    return arr
  }, [])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#4ADE80" transparent opacity={0.3} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  )
}

function CentralGlow() {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 0.3) * 0.05)
  })

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.15, 16, 16]} />
      <meshBasicMaterial color="#4ADE80" transparent opacity={0.4} />
    </mesh>
  )
}

function TechPill({ pos, index, hovered, setHovered, selected, setSelected, onFocus }) {
  const ref = useRef()
  const glowRef = useRef()
  const reduced = useReducedMotion()
  const isHovered = hovered === index
  const isSelected = selected === index

  useFrame((state) => {
    if (!ref.current || reduced) return
    const time = state.clock.elapsedTime
    const bob = Math.sin(time * 0.5 + index * 1.7) * 0.06
    ref.current.position.y = pos.y + bob

    if (isHovered || isSelected) {
      const s = isSelected ? 1.4 : 1.25
      ref.current.scale.lerp(new THREE.Vector3(s, s, s), 0.08)
    } else {
      ref.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.06)
    }

    if (glowRef.current) {
      glowRef.current.scale.setScalar(isHovered || isSelected ? 1.6 : 1)
      glowRef.current.material.opacity = isHovered || isSelected ? 0.3 : 0
    }
  })

  const handleClick = useCallback(() => {
    if (selected === index) {
      setSelected(null)
    } else {
      setSelected(index)
      if (onFocus) onFocus(pos)
    }
  }, [index, selected, setSelected, onFocus, pos])

  const handlePointerOver = useCallback(() => {
    setHovered(index)
    document.body.style.cursor = 'pointer'
  }, [index, setHovered])

  const handlePointerOut = useCallback(() => {
    setHovered(null)
    document.body.style.cursor = 'default'
  }, [setHovered])

  const pillColor = useMemo(() => new THREE.Color(pos.color), [pos.color])
  return (
    <group ref={ref} position={[pos.x, pos.y, pos.z]}>
      <mesh ref={glowRef}>
        <planeGeometry args={[1.2, 0.5]} />
        <meshBasicMaterial color={pos.color} transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh onClick={handleClick} onPointerOver={handlePointerOver} onPointerOut={handlePointerOut}>
        <planeGeometry args={[0.9, 0.35]} />
        <meshBasicMaterial
          color={isHovered || isSelected ? pillColor : new THREE.Color('#1a1a2e')}
          transparent
          opacity={isHovered || isSelected ? 1 : 0.85}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 0, -0.005]}>
        <planeGeometry args={[0.9, 0.35]} />
        <meshBasicMaterial color="#4ADE80" transparent opacity={isSelected ? 0.15 : 0} side={THREE.DoubleSide} />
      </mesh>
      <Text
        position={[0, 0, 0.01]}
        fontSize={0.1}
        color={isHovered || isSelected ? '#0A0A0B' : '#F2F2F2'}
        anchorX="center"
        anchorY="middle"
        fontWeight={700}
        letterSpacing={0.02}
      >
        {pos.name}
      </Text>
      {(isHovered || isSelected) && (
        <Html position={[0, isSelected ? -0.5 : -0.35, 0]} center>
          <div style={{
            background: 'rgba(10,10,11,0.92)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 8,
            padding: isSelected ? '14px 20px' : '6px 14px',
            fontSize: isSelected ? '0.85rem' : '0.7rem',
            color: '#F2F2F2',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            textAlign: 'center',
            boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
            transition: 'all 0.3s ease',
          }}>
            {isSelected ? (
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 4, color: pos.color }}>{pos.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{pos.category}</div>
                <div style={{ marginTop: 8, fontSize: '0.75rem', color: 'var(--color-accent-mint)', opacity: 0.8 }}>
                  Click to close ✕
                </div>
              </div>
            ) : (
              pos.category
            )}
          </div>
        </Html>
      )}
    </group>
  )
}

function Scene({ hovered, setHovered, selected, setSelected, onFocus }) {
  const groupRef = useRef()
  const mouseRef = useRef({ x: 0, y: 0 })

  const ringData = useMemo(() => {
    const map = {}
    POSITIONS.forEach((p) => {
      if (!map[p.catIndex]) map[p.catIndex] = { y: p.y, radius: p.radius, items: [] }
      map[p.catIndex].items.push(p)
    })
    return Object.values(map)
  }, [])

  useFrame(() => {
    if (!groupRef.current) return
    if (selected !== null) {
      groupRef.current.rotation.y += (mouseRef.current.x * 0.3 - groupRef.current.rotation.y) * 0.02
    } else {
      groupRef.current.rotation.y += 0.002
      const mx = mouseRef.current.x * 0.15
      const my = mouseRef.current.y * 0.08
      groupRef.current.rotation.y += (mx - groupRef.current.rotation.y + 0.002) * 0.01
      groupRef.current.rotation.x += (my - groupRef.current.rotation.x) * 0.01
    }
  })

  const handlePointerMove = useCallback((e) => {
    mouseRef.current = {
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: -(e.clientY / window.innerHeight) * 2 + 1,
    }
  }, [])

  return (
    <group
      ref={groupRef}
      onPointerMove={(e) => handlePointerMove(e.nativeEvent)}
    >
      <BackgroundParticles />
      <CentralGlow />
      {ringData.map((ring) => (
        <RingPath key={ring.y} radius={ring.radius} y={ring.y} color="#4ADE80" />
      ))}
      {ringData.map((ring) => (
        <ConnectionLines key={`conn-${ring.y}`} items={ring.items} />
      ))}
      {POSITIONS.map((pos, i) => (
        <TechPill
          key={pos.name}
          pos={pos}
          index={i}
          hovered={hovered}
          setHovered={setHovered}
          selected={selected}
          setSelected={setSelected}
          onFocus={onFocus}
        />
      ))}
    </group>
  )
}

export default function TechOrbit() {
  const [hovered, setHovered] = useState(null)
  const [selected, setSelected] = useState(null)
  const [cameraTarget, setCameraTarget] = useState(null)
  const reduced = useReducedMotion()

  const handleFocus = useCallback((pos) => {
    setCameraTarget(pos)
  }, [])

  const handleCanvasClick = useCallback((e) => {
    if (e.target === e.currentTarget) {
      setSelected(null)
      setCameraTarget(null)
    }
  }, [])

  if (reduced) {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: 12 }}>
        {TECHNOLOGIES.map((tech) => (
          <div key={tech.name} className="glass-sm" style={{ padding: '12px 16px', textAlign: 'center', fontSize: '0.85rem', fontWeight: 500 }}>
            {tech.name}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div style={{ width: '100%', height: 520, position: 'relative' }}>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        onPointerDown={handleCanvasClick}
        style={{ background: 'transparent' }}
      >
        <CameraController target={cameraTarget} selected={selected} />
        <Scene
          hovered={hovered}
          setHovered={setHovered}
          selected={selected}
          setSelected={setSelected}
          cameraTarget={cameraTarget}
          onFocus={handleFocus}
        />
      </Canvas>
    </div>
  )
}

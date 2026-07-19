import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const BASE = new THREE.Vector3(0, 0.1, 8.2)
const LOOK_AT = new THREE.Vector3(0.9, 0.3, 0)

// Camera rig: entrance dolly-in (fx.reveal), damped mouse parallax,
// and a slow pull-back + rise as the user scrolls away (fx.scroll).
export default function HeroCamera({ fx, mouse }) {
  const smooth = useRef({ x: 0, y: 0 })
  const look = useRef(new THREE.Vector3().copy(LOOK_AT))

  useFrame((state, delta) => {
    const damp = 1 - Math.pow(0.001, delta) // frame-rate independent lerp
    smooth.current.x += (mouse.current[0] - smooth.current.x) * damp * 0.55
    smooth.current.y += (mouse.current[1] - smooth.current.y) * damp * 0.55

    const reveal = 1 - Math.pow(1 - fx.reveal, 3) // ease-out cubic
    const cam = state.camera

    cam.position.x = BASE.x + smooth.current.x * 0.38
    cam.position.y = BASE.y + (1 - reveal) * 0.6 + smooth.current.y * 0.24 + fx.scroll * 1.1
    cam.position.z = BASE.z + (1 - reveal) * 2.4 + fx.scroll * 2.2

    look.current.set(
      LOOK_AT.x + smooth.current.x * 0.1,
      LOOK_AT.y + smooth.current.y * 0.06 - fx.scroll * 0.5,
      0
    )
    cam.lookAt(look.current)
  })

  return null
}

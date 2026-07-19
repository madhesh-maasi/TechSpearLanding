import { Environment, Lightformer } from '@react-three/drei'

// Ambient + key + rim, with a procedural environment (no network fetch)
// tinted to the brand palette for realistic metal reflections.
export default function HeroLighting() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 6]} intensity={1.6} color="#cfeef7" />
      <directionalLight position={[-4, 2, -3]} intensity={0.7} color="#8B5CF6" />
      {/* Rim light behind the laptop */}
      <pointLight position={[2.2, 0.6, -2.5]} intensity={30} distance={8} decay={2} color="#8B5CF6" />
      <pointLight position={[3.4, 2.2, -1.5]} intensity={18} distance={6} decay={2} color="#22D3EE" />

      <Environment resolution={64} frames={1}>
        <Lightformer intensity={1.6} color="#7dd3fc" position={[0, 4, 5]} scale={[7, 3, 1]} />
        <Lightformer intensity={1.0} color="#8B5CF6" position={[-5, 1, 2]} rotation-y={Math.PI / 3} scale={[3, 4, 1]} />
        <Lightformer intensity={1.2} color="#4ADE80" position={[5, -1, 3]} rotation-y={-Math.PI / 3} scale={[3, 2, 1]} />
        <Lightformer intensity={0.5} color="#ffffff" position={[0, -4, 2]} scale={[6, 2, 1]} />
      </Environment>
    </>
  )
}

import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'

function Orb({ compact, reducedMotion }) {
  const mesh = useRef()
  const material = useRef()

  useFrame(({ clock, pointer }) => {
    if (reducedMotion) return
    const time = clock.getElapsedTime()
    if (!mesh.current) return
    mesh.current.rotation.x = time * 0.12 + pointer.y * 0.12
    mesh.current.rotation.y = time * 0.18 + pointer.x * 0.18
    mesh.current.position.y = Math.sin(time * 0.55) * 0.12
  })

  return (
    <Float speed={reducedMotion ? 0 : 1.2} rotationIntensity={reducedMotion ? 0 : 0.12} floatIntensity={reducedMotion ? 0 : 0.24}>
      <mesh ref={mesh} scale={compact ? 1.65 : 2.05}>
        <icosahedronGeometry args={[1, compact ? 3 : 5]} />
        <meshStandardMaterial
          ref={material}
          color="#A8BFA9"
          emissive="#435146"
          emissiveIntensity={0.28}
          roughness={0.28}
          metalness={0.55}
          wireframe
        />
      </mesh>
      <mesh scale={compact ? 1.42 : 1.78}>
        <icosahedronGeometry args={[1, compact ? 2 : 3]} />
        <meshBasicMaterial color="#C5A46D" wireframe transparent opacity={0.12} />
      </mesh>
    </Float>
  )
}

function ParticleField({ compact, reducedMotion }) {
  const points = useRef()
  const positions = useMemo(() => {
    // Keep particle count lower on compact screens to limit GPU work on mobile.
    const count = compact ? 450 : 1200
    const values = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      values[i * 3] = (Math.random() - 0.5) * 11
      values[i * 3 + 1] = (Math.random() - 0.5) * 8
      values[i * 3 + 2] = (Math.random() - 0.5) * 7
    }
    return values
  }, [compact])

  useFrame(({ clock }) => {
    if (reducedMotion) return
    if (points.current) points.current.rotation.y = clock.getElapsedTime() * 0.018
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#A8BFA9" size={0.012} sizeAttenuation transparent opacity={0.72} />
    </points>
  )
}

export default function PortfolioScene({ compact, reducedMotion }) {
  return (
    <Canvas
      className="hero-canvas"
      frameloop={reducedMotion ? 'demand' : 'always'}
      // Lower pixel ratio and disable antialiasing on compact screens for smoother rendering.
      dpr={compact ? [1, 1.35] : [1, 1.7]}
      camera={{ position: [0, 0, 6.4], fov: 44 }}
      gl={{ alpha: true, antialias: !compact, powerPreference: 'low-power' }}
      performance={{ min: 0.65 }}
    >
      <ambientLight intensity={0.8} />
      <pointLight position={[4, 3, 5]} intensity={18} color="#C5A46D" />
      <pointLight position={[-4, -2, 1]} intensity={12} color="#A8BFA9" />
      <Orb compact={compact} reducedMotion={reducedMotion} />
      <ParticleField compact={compact} reducedMotion={reducedMotion} />
    </Canvas>
  )
}

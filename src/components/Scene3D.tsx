import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useRef } from 'react'
import { 
  Environment, 
  Float, 
  Html
} from '@react-three/drei'
import * as THREE from 'three'

function CrystallineOrb() {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
    }
  })
  
  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={[0, 1, 0]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#00bcd4"
          metalness={0.9}
          roughness={0.1}
          emissive="#001122"
        />
      </mesh>
    </Float>
  )
}

function SimpleFloor() {
  return (
    <mesh position={[0, -2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial 
        color="#0a0a0a" 
        metalness={0.9} 
        roughness={0.1}
      />
    </mesh>
  )
}

function ParticleField() {
  const particlesRef = useRef<THREE.Points>(null)
  
  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05
    }
  })
  
  const particleCount = 50
  const positions = new Float32Array(particleCount * 3)
  
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 30
    positions[i * 3 + 1] = Math.random() * 15
    positions[i * 3 + 2] = (Math.random() - 0.5) * 30
  }
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color="#00bcd4"
        sizeAttenuation
        transparent
        opacity={0.6}
      />
    </points>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1}
        color="#00bcd4"
      />
      <pointLight 
        position={[0, 5, 0]} 
        intensity={1} 
        color="#ffd700"
      />
      
      <CrystallineOrb />
      <SimpleFloor />
      <ParticleField />
      
      <Environment preset="night" />
    </>
  )
}

export default function Scene3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 2, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <Suspense fallback={
          <Html center>
            <div className="text-primary animate-pulse">Loading 3D Scene...</div>
          </Html>
        }>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  )
}
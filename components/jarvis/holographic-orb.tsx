'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial, Float, Trail, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { useJarvisStore, type JarvisState } from '@/lib/store'

interface OrbCoreProps {
  state: JarvisState
  audioLevel: number
}

function OrbCore({ state, audioLevel }: OrbCoreProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const innerRef = useRef<THREE.Mesh>(null)
  
  const baseDistort = useMemo(() => {
    switch (state) {
      case 'listening': return 0.4
      case 'processing': return 0.6
      case 'speaking': return 0.5
      default: return 0.2
    }
  }, [state])
  
  const baseSpeed = useMemo(() => {
    switch (state) {
      case 'listening': return 3
      case 'processing': return 8
      case 'speaking': return 4
      default: return 1
    }
  }, [state])
  
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2
      meshRef.current.rotation.x += delta * 0.1
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.3
      innerRef.current.rotation.z += delta * 0.15
    }
  })
  
  const distortionAmount = baseDistort + (audioLevel * 0.3)
  
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group>
        {/* Outer glow sphere */}
        <Sphere ref={meshRef} args={[1.5, 64, 64]}>
          <MeshDistortMaterial
            color="#00d4ff"
            attach="material"
            distort={distortionAmount}
            speed={baseSpeed}
            roughness={0.1}
            metalness={0.8}
            transparent
            opacity={0.3}
            emissive="#00d4ff"
            emissiveIntensity={0.5}
          />
        </Sphere>
        
        {/* Inner core sphere */}
        <Sphere ref={innerRef} args={[1, 48, 48]}>
          <MeshDistortMaterial
            color="#0088ff"
            attach="material"
            distort={distortionAmount * 0.8}
            speed={baseSpeed * 1.5}
            roughness={0}
            metalness={1}
            transparent
            opacity={0.6}
            emissive="#00aaff"
            emissiveIntensity={0.8}
          />
        </Sphere>
        
        {/* Innermost bright core */}
        <Sphere args={[0.5, 32, 32]}>
          <meshStandardMaterial
            color="#ffffff"
            emissive="#00d4ff"
            emissiveIntensity={state === 'idle' ? 1 : 2}
            transparent
            opacity={0.9}
          />
        </Sphere>
      </group>
    </Float>
  )
}

function ParticleRing({ state }: { state: JarvisState }) {
  const particlesRef = useRef<THREE.Points>(null)
  const count = 100
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      const radius = 2 + Math.random() * 0.5
      pos[i * 3] = Math.cos(angle) * radius
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.5
      pos[i * 3 + 2] = Math.sin(angle) * radius
    }
    return pos
  }, [])
  
  const rotationSpeed = useMemo(() => {
    switch (state) {
      case 'listening': return 0.5
      case 'processing': return 2
      case 'speaking': return 0.8
      default: return 0.2
    }
  }, [state])
  
  useFrame((_, delta) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * rotationSpeed
    }
  })
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00d4ff"
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  )
}

function OrbitalRings({ state }: { state: JarvisState }) {
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)
  
  const speed = state === 'processing' ? 2 : state === 'listening' ? 1 : 0.5
  
  useFrame((_, delta) => {
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * speed
    if (ring2Ref.current) ring2Ref.current.rotation.x += delta * speed * 0.7
    if (ring3Ref.current) ring3Ref.current.rotation.y += delta * speed * 0.5
  })
  
  return (
    <group>
      <mesh ref={ring1Ref} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2, 0.02, 16, 100]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.5}
          transparent
          opacity={0.6}
        />
      </mesh>
      <mesh ref={ring2Ref} rotation={[0, Math.PI / 3, Math.PI / 6]}>
        <torusGeometry args={[2.2, 0.015, 16, 100]} />
        <meshStandardMaterial
          color="#00aaff"
          emissive="#00aaff"
          emissiveIntensity={0.4}
          transparent
          opacity={0.5}
        />
      </mesh>
      <mesh ref={ring3Ref} rotation={[Math.PI / 6, Math.PI / 4, 0]}>
        <torusGeometry args={[2.4, 0.01, 16, 100]} />
        <meshStandardMaterial
          color="#0088ff"
          emissive="#0088ff"
          emissiveIntensity={0.3}
          transparent
          opacity={0.4}
        />
      </mesh>
    </group>
  )
}

function EnergyBeams({ state }: { state: JarvisState }) {
  const beamsRef = useRef<THREE.Group>(null)
  
  useFrame((_, delta) => {
    if (beamsRef.current && state !== 'idle') {
      beamsRef.current.rotation.y += delta * 3
    }
  })
  
  if (state === 'idle') return null
  
  const beamCount = state === 'processing' ? 8 : 4
  
  return (
    <group ref={beamsRef}>
      {Array.from({ length: beamCount }).map((_, i) => (
        <mesh
          key={i}
          rotation={[0, (i / beamCount) * Math.PI * 2, Math.PI / 2]}
          position={[0, 0, 0]}
        >
          <cylinderGeometry args={[0.01, 0.01, 4, 8]} />
          <meshStandardMaterial
            color={state === 'speaking' ? '#ffaa00' : '#00d4ff'}
            emissive={state === 'speaking' ? '#ffaa00' : '#00d4ff'}
            emissiveIntensity={1}
            transparent
            opacity={0.4}
          />
        </mesh>
      ))}
    </group>
  )
}

function Scene() {
  const { state, audioLevel } = useJarvisStore()
  
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#0088ff" />
      
      <Stars
        radius={50}
        depth={50}
        count={1000}
        factor={2}
        saturation={0}
        fade
        speed={0.5}
      />
      
      <Trail
        width={2}
        length={5}
        color="#00d4ff"
        attenuation={(t) => t * t}
      >
        <OrbCore state={state} audioLevel={audioLevel} />
      </Trail>
      
      <ParticleRing state={state} />
      <OrbitalRings state={state} />
      <EnergyBeams state={state} />
    </>
  )
}

export function HolographicOrb() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}

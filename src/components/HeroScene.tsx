import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'

function ParticleCloud() {
  const pointsRef = useRef<THREE.Points>(null)
  const mousePos = useRef({ x: 0, y: 0 })

  const count = 3000
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const amber = new THREE.Color('#F5A623')
    const white = new THREE.Color('#ffffff')

    for (let i = 0; i < count; i++) {
      const u = Math.random()
      const v = Math.random()
      const theta = u * 2.0 * Math.PI
      const phi = Math.acos(2.0 * v - 1.0)
      const r = Math.cbrt(Math.random()) * 8

      const sinPhi = Math.sin(phi)
      pos[i * 3] = r * sinPhi * Math.cos(theta)
      pos[i * 3 + 1] = r * sinPhi * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)

      const mixedColor = Math.random() > 0.4 ? amber : white
      col[i * 3] = mixedColor.r
      col[i * 3 + 1] = mixedColor.g
      col[i * 3 + 2] = mixedColor.b
    }
    return [pos, col]
  }, [count])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mousePos.current.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (pointsRef.current) {
        pointsRef.current.geometry.dispose()
        if (Array.isArray(pointsRef.current.material)) {
          pointsRef.current.material.forEach((m) => m.dispose())
        } else {
          pointsRef.current.material.dispose()
        }
      }
    }
  }, [])

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y += delta * 0.05

    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      mousePos.current.y * 0.1,
      0.05,
    )
    pointsRef.current.rotation.z = THREE.MathUtils.lerp(
      pointsRef.current.rotation.z,
      -mousePos.current.x * 0.1,
      0.05,
    )

    const scrollY = window.scrollY
    pointsRef.current.position.y = scrollY * 0.002
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

function FloatingShape() {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    return () => {
      if (meshRef.current) {
        meshRef.current.geometry.dispose()
        if (Array.isArray(meshRef.current.material)) {
          meshRef.current.material.forEach((m) => m.dispose())
        } else {
          meshRef.current.material.dispose()
        }
      }
    }
  }, [])

  useFrame((state, delta) => {
    if (!meshRef.current) return
    const speed = hovered ? 0.8 : 0.2
    meshRef.current.rotation.x += delta * speed
    meshRef.current.rotation.y += delta * (speed * 1.2)

    const t = state.clock.getElapsedTime()
    meshRef.current.position.y = Math.sin(t * 1.5) * 0.15

    const scrollY = window.scrollY
    const scrollProgress = Math.min(1, scrollY / (window.innerHeight * 0.5))
    const scale = Math.max(0, 1 - scrollProgress * 1.2)

    meshRef.current.scale.set(scale, scale, scale)
    meshRef.current.position.y += scrollProgress * 2
  })

  return (
    <mesh
      ref={meshRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <icosahedronGeometry args={[1.2, 1]} />
      <meshStandardMaterial
        color="#F5A623"
        wireframe
        transparent
        opacity={hovered ? 0.6 : 0.3}
      />
    </mesh>
  )
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0 h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[2, 3, 4]} color="#F5A623" intensity={2} />
        <ParticleCloud />
        <FloatingShape />
      </Canvas>
    </div>
  )
}

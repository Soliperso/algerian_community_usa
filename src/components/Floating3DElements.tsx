'use client'

import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { Float, Sphere, Box, Cylinder } from '@react-three/drei'
import { Suspense } from 'react'

function FloatingGeometry() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      
      <Float
        speed={2}
        rotationIntensity={1}
        floatIntensity={3}
      >
        <Sphere args={[0.4]} position={[-3, 2, -2]}>
          <meshStandardMaterial color="#2563eb" transparent opacity={0.8} />
        </Sphere>
      </Float>
      
      <Float
        speed={1.5}
        rotationIntensity={2}
        floatIntensity={2}
      >
        <Box args={[0.6, 0.6, 0.6]} position={[3, -1, -1]}>
          <meshStandardMaterial color="#dc2626" transparent opacity={0.7} />
        </Box>
      </Float>
      
      <Float
        speed={1.8}
        rotationIntensity={1.5}
        floatIntensity={2.5}
      >
        <Cylinder args={[0.3, 0.3, 0.8]} position={[-2, -2, 1]}>
          <meshStandardMaterial color="#059669" transparent opacity={0.6} />
        </Cylinder>
      </Float>
      
      <Float
        speed={2.2}
        rotationIntensity={0.8}
        floatIntensity={1.8}
      >
        <Sphere args={[0.3]} position={[2, 3, 0]}>
          <meshStandardMaterial color="#f59e0b" transparent opacity={0.8} />
        </Sphere>
      </Float>
      
      <Float
        speed={1.3}
        rotationIntensity={2.5}
        floatIntensity={2.2}
      >
        <Box args={[0.4, 0.8, 0.4]} position={[0, -3, -2]}>
          <meshStandardMaterial color="#7c3aed" transparent opacity={0.7} />
        </Box>
      </Float>
    </>
  )
}

interface Floating3DElementsProps {
  className?: string
}

export default function Floating3DElements({ className = '' }: Floating3DElementsProps) {
  return (
    <motion.div
      className={`absolute inset-0 pointer-events-none ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2, delay: 0.5 }}
    >
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <Suspense fallback={null}>
          <FloatingGeometry />
        </Suspense>
      </Canvas>
    </motion.div>
  )
}
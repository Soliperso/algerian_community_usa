'use client'

import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Float, Text3D, Environment } from '@react-three/drei'
import { Suspense } from 'react'

function Scene3D() {
  return (
    <Suspense fallback={null}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <Float
        speed={1.4}
        rotationIntensity={1}
        floatIntensity={2}
      >
        <mesh position={[-2, 0, 0]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#2563eb" />
        </mesh>
      </Float>
      <Float
        speed={1.8}
        rotationIntensity={1.5}
        floatIntensity={1.5}
      >
        <mesh position={[2, 0, 0]}>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshStandardMaterial color="#dc2626" />
        </mesh>
      </Float>
      <Float
        speed={1.2}
        rotationIntensity={0.8}
        floatIntensity={1.8}
      >
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 1, 8]} />
          <meshStandardMaterial color="#059669" />
        </mesh>
      </Float>
      <Environment preset="sunset" />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Suspense>
  )
}

interface HeroImageProps {
  className?: string
}

export default function HeroImage({ className = '' }: HeroImageProps) {
  return (
    <div className={`relative w-full h-full ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <div className="w-full h-full bg-gradient-to-br from-blue-100 via-white to-red-100 rounded-2xl overflow-hidden shadow-2xl">
          <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
            <Scene3D />
          </Canvas>
        </div>
      </motion.div>
      
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      />
      
      <motion.div
        className="absolute bottom-4 left-4 text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <h3 className="text-lg font-semibold mb-1">Algerian Heritage</h3>
        <p className="text-sm opacity-80">Unity • Culture • Progress</p>
      </motion.div>
    </div>
  )
}
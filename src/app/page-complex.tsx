'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedBackground from '@/components/AnimatedBackground'
import TypewriterText from '@/components/TypewriterText'
import AnimatedButton from '@/components/AnimatedButton'
import ScrollProgress from '@/components/ScrollProgress'
import FeatureCard from '@/components/FeatureCard'
import LoadingScreen from '@/components/LoadingScreen'
import AnimatedCounter from '@/components/AnimatedCounter'
import FloatingCulturalIcons from '@/components/FloatingCulturalIcons'
import NewsTicker from '@/components/NewsTicker'
import ClientOnly from '@/components/ClientOnly'
import { CalendarIcon, BookIcon, GraduationIcon, ChatIcon } from '@/components/AnimatedIcons'
import { HandshakeIcon, CalendarCheckIcon, BookOpenIcon } from '@/components/UIIcons'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import Navigation from '@/components/Navigation'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const { ref: featuresRef, isInView: featuresInView } = useScrollAnimation({ threshold: 0.1 })

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  const features = [
    {
      icon: <CalendarIcon />,
      title: "Events",
      description: "Organize and attend cultural events and gatherings"
    },
    {
      icon: <BookIcon />,
      title: "Resources", 
      description: "Access educational materials and community resources"
    },
    {
      icon: <GraduationIcon />,
      title: "Classrooms",
      description: "Join virtual learning sessions and workshops"
    },
    {
      icon: <ChatIcon />,
      title: "Community",
      description: "Connect with community members in real-time"
    }
  ]

  return (
    <>
      <LoadingScreen isLoading={isLoading} onLoadingComplete={handleLoadingComplete} />
      
      <div className="min-h-screen relative overflow-hidden">
        <ScrollProgress />
        <AnimatedBackground />
        
        <div className="relative z-10">
          <Navigation />

          <main>
            {/* Hero Section */}
            <section 
              className="min-h-screen flex items-center justify-center text-center relative pt-16"
              aria-label="Hero section with community information"
            >
              <ClientOnly>
                <FloatingCulturalIcons />
              </ClientOnly>
              <div className="container mx-auto px-4 relative z-10">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, duration: 1, type: "spring" }}
                  className="mb-8"
                  suppressHydrationWarning
                >
                  {/* Arabic greeting */}
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="text-lg md:text-xl text-green-700 font-semibold mb-4 direction-rtl"
                    suppressHydrationWarning
                  >
                    أهلاً وسهلاً • مرحبا • Azul
                  </motion.div>

                  <ClientOnly
                    fallback={
                      <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6">
                        Algerian Community USA
                      </h1>
                    }
                  >
                    <TypewriterText
                      text="Algerian Community USA"
                      className="text-6xl md:text-7xl font-bold text-gray-900 mb-6"
                      speed={80}
                      delay={1000}
                    />
                  </ClientOnly>

                  {/* Berber/Arabic subtitle */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 3.5, duration: 0.6 }}
                    className="text-2xl md:text-3xl font-semibold text-red-600 mb-4"
                    suppressHydrationWarning
                  >
                    الجالية الجزائرية في أمريكا
                  </motion.div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 4, duration: 0.8 }}
                  className="mb-8"
                  suppressHydrationWarning
                >
                  <p className="text-xl md:text-2xl text-gray-700 mb-6 max-w-4xl mx-auto leading-relaxed">
                    Uniting Algerians across America through <span className="text-green-700 font-semibold">heritage</span>, 
                    <span className="text-red-600 font-semibold"> culture</span>, and 
                    <span className="text-blue-700 font-semibold"> community</span>.
                  </p>
                  
                  <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                    From the Atlas Mountains to American cities — celebrating our roots while building our future together.
                  </p>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 4.5, duration: 0.8 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
                  suppressHydrationWarning
                >
                  <AnimatedButton 
                    variant="primary"
                    onClick={() => {
                      // Scroll to community section or navigate to signup
                      document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <HandshakeIcon className="w-5 h-5" />
                      Join Our Community
                    </div>
                  </AnimatedButton>
                  <AnimatedButton 
                    variant="secondary"
                    onClick={() => {
                      // Navigate to events page
                      window.location.href = '/events'
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <CalendarCheckIcon className="w-5 h-5" />
                      Upcoming Events
                    </div>
                  </AnimatedButton>
                  <AnimatedButton 
                    variant="secondary"
                    onClick={() => {
                      // Navigate to resources page
                      window.location.href = '/resources'
                    }}
                    className="hidden sm:block"
                  >
                    <div className="flex items-center gap-2">
                      <BookOpenIcon className="w-5 h-5" />
                      Resources
                    </div>
                  </AnimatedButton>
                </motion.div>

                {/* Hero Statistics */}
                <ClientOnly
                  fallback={
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-16">
                      <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-green-700">2500+</div>
                        <p className="text-sm md:text-base text-gray-600 mt-2">Active Members</p>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-red-600">48</div>
                        <p className="text-sm md:text-base text-gray-600 mt-2">US States</p>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-blue-700">75+</div>
                        <p className="text-sm md:text-base text-gray-600 mt-2">Monthly Events</p>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-green-700">15</div>
                        <p className="text-sm md:text-base text-gray-600 mt-2">Years Strong</p>
                      </div>
                    </div>
                  }
                >
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 5, duration: 0.8 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-16"
                    role="region"
                    aria-label="Community statistics"
                  >
                    <div className="text-center">
                      <AnimatedCounter
                        end={2500}
                        suffix="+"
                        className="text-3xl md:text-4xl font-bold text-green-700"
                      />
                      <p className="text-sm md:text-base text-gray-600 mt-2">Active Members</p>
                    </div>
                    <div className="text-center">
                      <AnimatedCounter
                        end={48}
                        className="text-3xl md:text-4xl font-bold text-red-600"
                      />
                      <p className="text-sm md:text-base text-gray-600 mt-2">US States</p>
                    </div>
                    <div className="text-center">
                      <AnimatedCounter
                        end={75}
                        suffix="+"
                        className="text-3xl md:text-4xl font-bold text-blue-700"
                      />
                      <p className="text-sm md:text-base text-gray-600 mt-2">Monthly Events</p>
                    </div>
                    <div className="text-center">
                      <AnimatedCounter
                        end={15}
                        className="text-3xl md:text-4xl font-bold text-green-700"
                      />
                      <p className="text-sm md:text-base text-gray-600 mt-2">Years Strong</p>
                    </div>
                  </motion.div>
                </ClientOnly>

                {/* News Ticker */}
                <ClientOnly>
                  <NewsTicker />
                </ClientOnly>

                {/* Floating action hint */}
                <motion.div
                  className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="text-gray-500 text-sm">
                    <motion.div
                      className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 4 }}
                    >
                      <motion.div
                        className="w-1 h-3 bg-gray-400 rounded-full mt-2"
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    </motion.div>
                    <p className="mt-2">Scroll to explore</p>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Features Section */}
            <section id="features" ref={featuresRef} className="py-20 relative">
              <div className="container mx-auto px-4">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={featuresInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8 }}
                  className="text-center mb-16"
                >
                  <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Community Features
                  </h3>
                  <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Discover the tools and resources that bring our community together
                  </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {features.map((feature, index) => (
                    <FeatureCard
                      key={feature.title}
                      icon={feature.icon}
                      title={feature.title}
                      description={feature.description}
                      delay={featuresInView ? index * 0.2 : 0}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-gradient-to-r from-blue-700 via-white to-red-600 text-gray-900 relative overflow-hidden">
              <div className="absolute inset-0 bg-blue-900/10" />
              <div className="container mx-auto px-4 relative z-10">
                <div className="grid md:grid-cols-3 gap-8 text-center">
                  {[
                    { number: "1000+", label: "Community Members" },
                    { number: "50+", label: "Monthly Events" },
                    { number: "25+", label: "Cities Connected" }
                  ].map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.2, duration: 0.6 }}
                      className="group"
                    >
                      <motion.h4 
                        className="text-5xl font-bold mb-2 text-blue-800"
                        whileHover={{ scale: 1.1 }}
                      >
                        {stat.number}
                      </motion.h4>
                      <p className="text-xl font-semibold text-red-700">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          </main>

          <footer className="bg-gray-900 text-white py-12 relative">
            <div className="container mx-auto px-4">
              <div className="text-center">
                <motion.h4
                  className="text-2xl font-bold mb-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.8 }}
                >
                  Algerian Community USA
                </motion.h4>
                <motion.p
                  className="text-gray-400 mb-8"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >
                  Building bridges across cultures since 2025
                </motion.p>
                <motion.p
                  className="text-gray-500"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                >
                  &copy; 2025 Algerian Community USA. All rights reserved.
                </motion.p>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}

'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import ScrollProgress from '@/components/ScrollProgress'
import AnimatedBackground from '@/components/AnimatedBackground'
import { GraduationIcon } from '@/components/AnimatedIcons'
import { LiveDotIcon, CheckmarkIcon } from '@/components/UIIcons'

interface Course {
  id: number
  title: string
  instructor: string
  description: string
  level: 'beginner' | 'intermediate' | 'advanced'
  category: string
  duration: string
  schedule: string
  enrolled: number
  maxStudents: number
  price: number
  isLive: boolean
  startDate: string
  image: string
  features: string[]
}

interface Instructor {
  id: number
  name: string
  title: string
  bio: string
  specialties: string[]
  rating: number
  students: number
  courses: number
  avatar: string
}

const Classrooms = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedLevel, setSelectedLevel] = useState<string>('all')
  
  const [courses] = useState<Course[]>([
    {
      id: 1,
      title: "Arabic Language for Beginners",
      instructor: "Dr. Amina Benali",
      description: "Learn to read, write, and speak Arabic with focus on Algerian dialect and Modern Standard Arabic.",
      level: "beginner",
      category: "Language",
      duration: "8 weeks",
      schedule: "Tuesdays & Thursdays, 7:00 PM EST",
      enrolled: 23,
      maxStudents: 30,
      price: 0,
      isLive: true,
      startDate: "2025-01-15",
      image: "/api/placeholder/400/250",
      features: ["Interactive lessons", "Cultural context", "Practice exercises", "Native speaker instructor"]
    },
    {
      id: 2,
      title: "Algerian History & Heritage",
      instructor: "Prof. Karim Zemmouri",
      description: "Explore the rich history of Algeria from ancient times to modern independence.",
      level: "intermediate",
      category: "Culture",
      duration: "6 weeks",
      schedule: "Saturdays, 2:00 PM EST",
      enrolled: 18,
      maxStudents: 25,
      price: 0,
      isLive: false,
      startDate: "2025-02-01",
      image: "/api/placeholder/400/250",
      features: ["Historical documents", "Video lectures", "Discussion forums", "Guest speakers"]
    },
    {
      id: 3,
      title: "Traditional Algerian Cooking",
      instructor: "Chef Fatima Ouali",
      description: "Master authentic Algerian recipes and cooking techniques passed down through generations.",
      level: "beginner",
      category: "Culinary",
      duration: "4 weeks",
      schedule: "Sundays, 11:00 AM EST",
      enrolled: 15,
      maxStudents: 20,
      price: 79,
      isLive: true,
      startDate: "2025-01-20",
      image: "/api/placeholder/400/250",
      features: ["Live cooking demos", "Recipe collection", "Shopping guides", "Q&A sessions"]
    },
    {
      id: 4,
      title: "Business Arabic for Professionals",
      instructor: "Yacine Mansouri",
      description: "Advanced Arabic language course focused on business communication and professional contexts.",
      level: "advanced",
      category: "Language",
      duration: "10 weeks",
      schedule: "Mondays & Wednesdays, 8:00 PM EST",
      enrolled: 12,
      maxStudents: 15,
      price: 149,
      isLive: true,
      startDate: "2025-02-10",
      image: "/api/placeholder/400/250",
      features: ["Business vocabulary", "Presentation skills", "Networking practice", "Certificate included"]
    },
    {
      id: 5,
      title: "Parenting in the Diaspora",
      instructor: "Dr. Leila Benslimane",
      description: "Navigate the challenges of raising Algerian-American children while preserving cultural identity.",
      level: "beginner",
      category: "Family",
      duration: "6 weeks",
      schedule: "Thursdays, 7:30 PM EST",
      enrolled: 28,
      maxStudents: 35,
      price: 0,
      isLive: false,
      startDate: "2025-01-25",
      image: "/api/placeholder/400/250",
      features: ["Expert guidance", "Parent community", "Resource sharing", "Cultural activities"]
    },
    {
      id: 6,
      title: "U.S. Citizenship Test Preparation",
      instructor: "Ahmed Larbi",
      description: "Comprehensive preparation for the U.S. citizenship test with practice questions and mock interviews.",
      level: "intermediate",
      category: "Civic",
      duration: "8 weeks",
      schedule: "Saturdays, 10:00 AM EST",
      enrolled: 22,
      maxStudents: 30,
      price: 0,
      isLive: true,
      startDate: "2025-02-05",
      image: "/api/placeholder/400/250",
      features: ["Practice tests", "Mock interviews", "Study materials", "Success guarantee"]
    }
  ])

  const [instructors] = useState<Instructor[]>([
    {
      id: 1,
      name: "Dr. Amina Benali",
      title: "Arabic Language Professor",
      bio: "PhD in Arabic Literature with 15 years of teaching experience. Specialized in Modern Standard Arabic and North African dialects.",
      specialties: ["Arabic Language", "Literature", "Linguistics"],
      rating: 4.9,
      students: 847,
      courses: 12,
      avatar: "/api/placeholder/80/80"
    },
    {
      id: 2,
      name: "Prof. Karim Zemmouri",
      title: "History Professor",
      bio: "Professor of North African History at University. Expert in Algerian independence movement and modern history.",
      specialties: ["Algerian History", "Politics", "Culture"],
      rating: 4.8,
      students: 623,
      courses: 8,
      avatar: "/api/placeholder/80/80"
    },
    {
      id: 3,
      name: "Chef Fatima Ouali",
      title: "Culinary Expert",
      bio: "Professional chef and cookbook author specializing in authentic Algerian cuisine. Featured in multiple cooking shows.",
      specialties: ["Traditional Cooking", "Culinary Arts", "Food Culture"],
      rating: 4.9,
      students: 534,
      courses: 6,
      avatar: "/api/placeholder/80/80"
    }
  ])

  const categories = [
    { id: 'all', name: 'All Courses' },
    { id: 'Language', name: 'Language' },
    { id: 'Culture', name: 'Culture' },
    { id: 'Culinary', name: 'Culinary' },
    { id: 'Family', name: 'Family' },
    { id: 'Civic', name: 'Civic' }
  ]

  const levels = [
    { id: 'all', name: 'All Levels' },
    { id: 'beginner', name: 'Beginner' },
    { id: 'intermediate', name: 'Intermediate' },
    { id: 'advanced', name: 'Advanced' }
  ]

  const filteredCourses = courses.filter(course => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel
    return matchesCategory && matchesLevel
  })

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-500'
      case 'intermediate': return 'bg-yellow-500'
      case 'advanced': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Language': 'bg-blue-500',
      'Culture': 'bg-purple-500',
      'Culinary': 'bg-orange-500',
      'Family': 'bg-pink-500',
      'Civic': 'bg-indigo-500'
    }
    return colors[category] || 'bg-gray-500'
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <ScrollProgress />
      <AnimatedBackground />
      
      <div className="relative z-10">
        <Navigation />

        <main className="pt-16">
          {/* Hero Section */}
          <section className="py-20 text-center relative">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center justify-center mb-6">
                  <GraduationIcon />
                  <h1 className="text-5xl md:text-6xl font-bold text-gray-900 ml-4">
                    Community Classrooms
                  </h1>
                </div>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  Learn, grow, and connect through our diverse range of courses designed for the Algerian-American community.
                </p>
              </motion.div>
            </div>
          </section>

          {/* Stats Section */}
          <section className="py-16 bg-gradient-to-r from-green-600 to-red-600 text-white">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-4 gap-8 text-center">
                {[
                  { number: "24", label: "Active Courses" },
                  { number: "1,847", label: "Students Enrolled" },
                  { number: "18", label: "Expert Instructors" },
                  { number: "94%", label: "Completion Rate" }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.2, duration: 0.6 }}
                    className="group"
                  >
                    <motion.h4 
                      className="text-4xl font-bold mb-2"
                      whileHover={{ scale: 1.1 }}
                    >
                      {stat.number}
                    </motion.h4>
                    <p className="text-lg opacity-90">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Filters */}
          <section className="py-8 bg-white/80 backdrop-blur-sm sticky top-16 z-40">
            <div className="container mx-auto px-4">
              <div className="flex flex-col lg:flex-row justify-center items-center gap-6">
                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-3">
                  {categories.map((category) => (
                    <motion.button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                        selectedCategory === category.id
                          ? 'bg-green-600 text-white shadow-lg'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {category.name}
                    </motion.button>
                  ))}
                </div>

                {/* Level Filter */}
                <div className="flex flex-wrap justify-center gap-3">
                  {levels.map((level) => (
                    <motion.button
                      key={level.id}
                      onClick={() => setSelectedLevel(level.id)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                        selectedLevel === level.id
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {level.name}
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Courses Grid */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <motion.div
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                {filteredCourses.map((course, index) => (
                  <motion.div
                    key={course.id}
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    {/* Course Image */}
                    <div className="h-48 bg-gradient-to-br from-green-400 to-red-400 relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getCategoryColor(course.category)}`}>
                          {course.category}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getLevelColor(course.level)}`}>
                          {course.level}
                        </span>
                      </div>
                      <div className="absolute top-4 right-4">
                        {course.isLive && (
                          <span className="px-3 py-1 bg-red-500 text-white text-xs rounded-full animate-pulse">
                            <LiveDotIcon className="w-3 h-3 mr-1" /> Live
                          </span>
                        )}
                      </div>
                      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                        <span className="text-sm font-medium text-gray-800">
                          {course.enrolled}/{course.maxStudents} enrolled
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-bold text-gray-900">{course.title}</h3>
                        <span className="text-lg font-bold text-green-600">
                          {course.price === 0 ? 'Free' : `$${course.price}`}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 mb-3">by {course.instructor}</p>
                      <p className="text-gray-700 mb-4 text-sm">{course.description}</p>
                      
                      <div className="space-y-2 mb-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span>{course.schedule}</span>
                        </div>
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span>Starts {new Date(course.startDate).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="flex flex-wrap gap-1">
                          {course.features.slice(0, 3).map((feature) => (
                            <span key={feature} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">
                              <CheckmarkIcon className="w-3 h-3 mr-1" /> {feature}
                            </span>
                          ))}
                        </div>
                      </div>

                      <motion.button
                        className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {course.enrolled >= course.maxStudents ? 'Waitlist' : 'Enroll Now'}
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {filteredCourses.length === 0 && (
                <motion.div 
                  className="text-center py-16"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <p className="text-xl text-gray-600">No courses found matching your criteria.</p>
                  <motion.button
                    onClick={() => {
                      setSelectedCategory('all')
                      setSelectedLevel('all')
                    }}
                    className="mt-4 text-green-600 hover:text-green-700 underline"
                    whileHover={{ scale: 1.05 }}
                  >
                    Clear filters
                  </motion.button>
                </motion.div>
              )}
            </div>
          </section>

          {/* Featured Instructors */}
          <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
              <motion.h2
                className="text-3xl font-bold text-gray-900 mb-12 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                Featured Instructors
              </motion.h2>
              <div className="grid md:grid-cols-3 gap-8">
                {instructors.map((instructor, index) => (
                  <motion.div
                    key={instructor.id}
                    className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.2, duration: 0.6 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-red-400 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-3xl font-bold">
                      {instructor.name.charAt(0)}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{instructor.name}</h3>
                    <p className="text-green-600 font-medium mb-4">{instructor.title}</p>
                    <p className="text-gray-600 text-sm mb-6">{instructor.bio}</p>
                    
                    <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                      <div>
                        <div className="text-2xl font-bold text-gray-900">{instructor.rating}</div>
                        <div className="text-xs text-gray-600">Rating</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-900">{instructor.students}</div>
                        <div className="text-xs text-gray-600">Students</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-900">{instructor.courses}</div>
                        <div className="text-xs text-gray-600">Courses</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 justify-center mb-6">
                      {instructor.specialties.map((specialty) => (
                        <span key={specialty} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                          {specialty}
                        </span>
                      ))}
                    </div>

                    <motion.button
                      className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      View Profile
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-20 bg-gradient-to-r from-green-600 to-red-600 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/20" />
            <div className="container mx-auto px-4 relative z-10">
              <motion.div 
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl font-bold mb-6">Want to Teach?</h2>
                <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                  Share your expertise with our community. Apply to become an instructor and help others learn and grow.
                </p>
                <motion.button
                  className="bg-white text-green-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Become an Instructor
                </motion.button>
              </motion.div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default Classrooms
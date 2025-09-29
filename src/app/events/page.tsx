'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import ScrollProgress from '@/components/ScrollProgress'
import AnimatedBackground from '@/components/AnimatedBackground'
import { CalendarIcon } from '@/components/AnimatedIcons'

interface Event {
  id: number
  title: string
  date: string
  time: string
  location: string
  description: string
  image: string
  category: 'cultural' | 'educational' | 'social' | 'religious'
  attendees: number
  maxAttendees: number
}

const Events = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [events] = useState<Event[]>([
    {
      id: 1,
      title: "Algerian Independence Day Celebration",
      date: "2025-07-05",
      time: "6:00 PM",
      location: "Community Center, New York",
      description: "Join us for a grand celebration of Algeria's independence with traditional music, dance, and authentic cuisine.",
      image: "/api/placeholder/400/250",
      category: "cultural",
      attendees: 245,
      maxAttendees: 300
    },
    {
      id: 2,
      title: "Arabic Language Workshop",
      date: "2025-10-15",
      time: "2:00 PM",
      location: "Virtual Event",
      description: "Interactive Arabic language learning session for beginners and intermediate speakers.",
      image: "/api/placeholder/400/250",
      category: "educational",
      attendees: 89,
      maxAttendees: 100
    },
    {
      id: 3,
      title: "Community Iftar Gathering",
      date: "2025-03-20",
      time: "7:30 PM",
      location: "Islamic Center, Chicago",
      description: "Break your fast with the community during Ramadan. Traditional Algerian dishes will be served.",
      image: "/api/placeholder/400/250",
      category: "religious",
      attendees: 156,
      maxAttendees: 200
    },
    {
      id: 4,
      title: "Young Professionals Networking",
      date: "2025-11-08",
      time: "7:00 PM",
      location: "Downtown Hotel, Los Angeles",
      description: "Connect with other Algerian professionals and entrepreneurs in your area.",
      image: "/api/placeholder/400/250",
      category: "social",
      attendees: 67,
      maxAttendees: 80
    },
    {
      id: 5,
      title: "Traditional Cooking Class",
      date: "2025-12-02",
      time: "11:00 AM",
      location: "Cultural Center, Boston",
      description: "Learn to prepare authentic Algerian dishes with master chef Fatima Benali.",
      image: "/api/placeholder/400/250",
      category: "cultural",
      attendees: 34,
      maxAttendees: 40
    },
    {
      id: 6,
      title: "University Application Workshop",
      date: "2025-09-25",
      time: "3:00 PM",
      location: "Library, Houston",
      description: "Get guidance on college applications and scholarship opportunities for Algerian students.",
      image: "/api/placeholder/400/250",
      category: "educational",
      attendees: 78,
      maxAttendees: 100
    }
  ])

  const categories = [
    { id: 'all', name: 'All Events', color: 'bg-gray-600' },
    { id: 'cultural', name: 'Cultural', color: 'bg-green-600' },
    { id: 'educational', name: 'Educational', color: 'bg-blue-600' },
    { id: 'social', name: 'Social', color: 'bg-purple-600' },
    { id: 'religious', name: 'Religious', color: 'bg-red-600' }
  ]

  const filteredEvents = selectedCategory === 'all' 
    ? events 
    : events.filter(event => event.category === selectedCategory)

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const getCategoryColor = (category: string) => {
    const categoryObj = categories.find(cat => cat.id === category)
    return categoryObj?.color || 'bg-gray-600'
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
                  <CalendarIcon />
                  <h1 className="text-5xl md:text-6xl font-bold text-gray-900 ml-4">
                    Community Events
                  </h1>
                </div>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  Discover and join upcoming events that bring our Algerian community together across the United States.
                </p>
              </motion.div>
            </div>
          </section>

          {/* Category Filter */}
          <section className="py-8 bg-white/80 backdrop-blur-sm sticky top-16 z-40">
            <div className="container mx-auto px-4">
              <motion.div 
                className="flex flex-wrap justify-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                {categories.map((category, index) => (
                  <motion.button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-6 py-3 rounded-full text-white font-medium transition-all duration-300 ${
                      selectedCategory === category.id 
                        ? `${category.color} scale-105 shadow-lg` 
                        : 'bg-gray-400 hover:bg-gray-500'
                    }`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {category.name}
                  </motion.button>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Events Grid */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <motion.div
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                {filteredEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + index * 0.1, duration: 0.6 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    {/* Event Image */}
                    <div className="h-48 bg-gradient-to-br from-green-400 to-red-400 relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="absolute top-4 left-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium text-white ${getCategoryColor(event.category)}`}>
                          {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                        </span>
                      </div>
                      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
                        <span className="text-sm font-medium text-gray-800">
                          {event.attendees}/{event.maxAttendees}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>
                      
                      <div className="space-y-2 mb-6">
                        <div className="flex items-center text-gray-700">
                          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span className="text-sm">{formatDate(event.date)}</span>
                        </div>
                        <div className="flex items-center text-gray-700">
                          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-sm">{event.time}</span>
                        </div>
                        <div className="flex items-center text-gray-700">
                          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span className="text-sm">{event.location}</span>
                        </div>
                      </div>

                      <div className="flex space-x-3">
                        <motion.button
                          className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Register
                        </motion.button>
                        <motion.button
                          className="px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Details
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {filteredEvents.length === 0 && (
                <motion.div 
                  className="text-center py-16"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <p className="text-xl text-gray-600">No events found in this category.</p>
                </motion.div>
              )}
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
                <h2 className="text-4xl font-bold mb-6">Want to Host an Event?</h2>
                <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                  Share your ideas and help organize events that bring our community together.
                </p>
                <motion.button
                  className="bg-white text-green-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Submit Event Proposal
                </motion.button>
              </motion.div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default Events
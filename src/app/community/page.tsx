'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import ScrollProgress from '@/components/ScrollProgress'
import AnimatedBackground from '@/components/AnimatedBackground'
import { ChatIcon } from '@/components/AnimatedIcons'
import { UsersIcon, ChatBubbleIcon, BuildingIcon, LocationIcon } from '@/components/UIIcons'

interface CommunityMember {
  id: number
  name: string
  title: string
  location: string
  avatar: string
  bio: string
  interests: string[]
  joinDate: string
}

interface ForumPost {
  id: number
  author: string
  title: string
  content: string
  timestamp: string
  replies: number
  likes: number
  category: string
}

const Community = () => {
  const [activeTab, setActiveTab] = useState<'members' | 'forum' | 'groups'>('members')
  
  const [featuredMembers] = useState<CommunityMember[]>([
    {
      id: 1,
      name: "Amina Benali",
      title: "Software Engineer",
      location: "San Francisco, CA",
      avatar: "/api/placeholder/80/80",
      bio: "Passionate about technology and bridging cultures through innovation.",
      interests: ["Technology", "Photography", "Traditional Music"],
      joinDate: "2023-01-15"
    },
    {
      id: 2,
      name: "Karim Zemmouri",
      title: "Medical Student",
      location: "New York, NY",
      avatar: "/api/placeholder/80/80",
      bio: "Future doctor dedicated to serving diverse communities.",
      interests: ["Medicine", "Football", "Community Service"],
      joinDate: "2023-03-22"
    },
    {
      id: 3,
      name: "Fatima Ouali",
      title: "Business Owner",
      location: "Chicago, IL",
      avatar: "/api/placeholder/80/80",
      bio: "Entrepreneur promoting Algerian cuisine and culture in America.",
      interests: ["Cooking", "Business", "Cultural Events"],
      joinDate: "2022-11-08"
    },
    {
      id: 4,
      name: "Yacine Mansouri",
      title: "Artist",
      location: "Los Angeles, CA",
      avatar: "/api/placeholder/80/80",
      bio: "Contemporary artist exploring North African themes in modern art.",
      interests: ["Art", "Cultural Heritage", "Exhibition"],
      joinDate: "2023-05-12"
    }
  ])

  const [forumPosts] = useState<ForumPost[]>([
    {
      id: 1,
      author: "Amina B.",
      title: "Best Algerian restaurants in the Bay Area?",
      content: "Looking for authentic Algerian food recommendations in San Francisco and surrounding areas...",
      timestamp: "2 hours ago",
      replies: 8,
      likes: 15,
      category: "Food & Culture"
    },
    {
      id: 2,
      author: "Karim Z.",
      title: "Study group for Arabic language learners",
      content: "Anyone interested in forming a study group for Arabic conversation practice?",
      timestamp: "5 hours ago",
      replies: 12,
      likes: 23,
      category: "Education"
    },
    {
      id: 3,
      author: "Fatima O.",
      title: "Independence Day celebration planning",
      content: "Let's organize an amazing July 5th celebration this year! Who wants to help?",
      timestamp: "1 day ago",
      replies: 34,
      likes: 67,
      category: "Events"
    },
    {
      id: 4,
      author: "Yacine M.",
      title: "Sharing Algerian art with American audiences",
      content: "Tips and experiences on showcasing our cultural heritage through art...",
      timestamp: "2 days ago",
      replies: 6,
      likes: 19,
      category: "Arts & Culture"
    }
  ])

  const tabs = [
    { id: 'members', name: 'Members', icon: <UsersIcon className="w-4 h-4" /> },
    { id: 'forum', name: 'Forum', icon: <ChatBubbleIcon className="w-4 h-4" /> },
    { id: 'groups', name: 'Groups', icon: <BuildingIcon className="w-4 h-4" /> }
  ]

  const communityGroups = [
    {
      name: "Young Professionals",
      members: 324,
      description: "Networking and career development for Algerian professionals",
      category: "Professional"
    },
    {
      name: "Parents & Families",
      members: 198,
      description: "Supporting families raising children in the diaspora",
      category: "Family"
    },
    {
      name: "Students Network",
      members: 412,
      description: "Academic support and social connections for students",
      category: "Education"
    },
    {
      name: "Cultural Heritage",
      members: 276,
      description: "Preserving and sharing Algerian traditions and culture",
      category: "Culture"
    },
    {
      name: "Business Circle",
      members: 156,
      description: "Entrepreneurs and business owners supporting each other",
      category: "Business"
    },
    {
      name: "Tech Innovators",
      members: 189,
      description: "Technology professionals and enthusiasts",
      category: "Technology"
    }
  ]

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
                  <ChatIcon />
                  <h1 className="text-5xl md:text-6xl font-bold text-gray-900 ml-4">
                    Our Community
                  </h1>
                </div>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  Connect with fellow Algerians across America. Share experiences, build friendships, and strengthen our bonds.
                </p>
              </motion.div>
            </div>
          </section>

          {/* Stats Section */}
          <section className="py-16 bg-gradient-to-r from-green-600 to-red-600 text-white">
            <div className="container mx-auto px-4">
              <div className="grid md:grid-cols-4 gap-8 text-center">
                {[
                  { number: "2,847", label: "Active Members" },
                  { number: "156", label: "Cities Represented" },
                  { number: "89", label: "Community Groups" },
                  { number: "1,234", label: "Connections Made" }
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

          {/* Navigation Tabs */}
          <section className="py-8 bg-white/80 backdrop-blur-sm sticky top-16 z-40">
            <div className="container mx-auto px-4">
              <motion.div 
                className="flex justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <div className="flex bg-gray-200 rounded-full p-1">
                  {tabs.map((tab) => (
                    <motion.button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as 'members' | 'forum' | 'groups')}
                      className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                        activeTab === tab.id
                          ? 'bg-green-600 text-white shadow-lg'
                          : 'text-gray-600 hover:text-gray-800'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span className="mr-2">{tab.icon}</span>
                      {tab.name}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* Content Sections */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              {activeTab === 'members' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Featured Members</h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuredMembers.map((member, index) => (
                      <motion.div
                        key={member.id}
                        className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all duration-300"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-red-400 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                          {member.name.charAt(0)}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                        <p className="text-green-600 font-medium mb-2">{member.title}</p>
                        <div className="flex items-center justify-center text-gray-600 text-sm mb-3">
                          <LocationIcon className="w-4 h-4 mr-1" />
                          {member.location}
                        </div>
                        <p className="text-gray-700 text-sm mb-4">{member.bio}</p>
                        <div className="flex flex-wrap gap-1 justify-center mb-4">
                          {member.interests.map((interest) => (
                            <span key={interest} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                              {interest}
                            </span>
                          ))}
                        </div>
                        <motion.button
                          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Connect
                        </motion.button>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'forum' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">Community Forum</h2>
                    <motion.button
                      className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      New Post
                    </motion.button>
                  </div>
                  <div className="space-y-6">
                    {forumPosts.map((post, index) => (
                      <motion.div
                        key={post.id}
                        className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        whileHover={{ scale: 1.01 }}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full mr-3">
                              {post.category}
                            </span>
                            <span className="text-gray-500 text-sm">{post.timestamp}</span>
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h3>
                        <p className="text-gray-600 mb-4">{post.content}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-700 font-medium">by {post.author}</span>
                          <div className="flex items-center space-x-4 text-gray-600">
                            <span className="flex items-center">
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                              </svg>
                              {post.replies}
                            </span>
                            <span className="flex items-center">
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                              </svg>
                              {post.likes}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'groups' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Community Groups</h2>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {communityGroups.map((group, index) => (
                      <motion.div
                        key={group.name}
                        className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                            {group.category}
                          </span>
                          <span className="text-gray-600 text-sm">{group.members} members</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">{group.name}</h3>
                        <p className="text-gray-600 mb-6">{group.description}</p>
                        <motion.button
                          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          Join Group
                        </motion.button>
                      </motion.div>
                    ))}
                  </div>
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
                <h2 className="text-4xl font-bold mb-6">Join Our Growing Community</h2>
                <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                  Connect with thousands of Algerians across America. Share your story, make friends, and build lasting connections.
                </p>
                <motion.button
                  className="bg-white text-green-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors mr-4"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Create Profile
                </motion.button>
                <motion.button
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-white hover:text-green-600 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Browse Members
                </motion.button>
              </motion.div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default Community
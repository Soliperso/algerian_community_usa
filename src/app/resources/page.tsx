'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import ScrollProgress from '@/components/ScrollProgress'
import AnimatedBackground from '@/components/AnimatedBackground'
import { BookIcon } from '@/components/AnimatedIcons'
import { DocumentIcon, GlobeIcon, VideoIcon, ClipboardIcon, EditIcon, BookOpenIcon } from '@/components/UIIcons'

interface Resource {
  id: number
  title: string
  description: string
  category: string
  type: 'document' | 'website' | 'video' | 'guide' | 'form'
  url: string
  downloadable: boolean
  featured: boolean
  tags: string[]
  lastUpdated: string
}

const Resources = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')
  
  const [resources] = useState<Resource[]>([
    {
      id: 1,
      title: "Immigration and Visa Guide",
      description: "Comprehensive guide for Algerians seeking to immigrate or visit the United States.",
      category: "Immigration",
      type: "guide",
      url: "#",
      downloadable: true,
      featured: true,
      tags: ["visa", "immigration", "legal", "documentation"],
      lastUpdated: "2024-12-01"
    },
    {
      id: 2,
      title: "U.S. Education System Overview",
      description: "Understanding the American education system from K-12 through higher education.",
      category: "Education",
      type: "document",
      url: "#",
      downloadable: true,
      featured: true,
      tags: ["education", "schools", "universities", "students"],
      lastUpdated: "2024-11-15"
    },
    {
      id: 3,
      title: "Healthcare Navigation Guide",
      description: "How to access healthcare services, insurance, and medical care in the United States.",
      category: "Healthcare",
      type: "guide",
      url: "#",
      downloadable: true,
      featured: false,
      tags: ["healthcare", "insurance", "medical", "wellness"],
      lastUpdated: "2024-10-30"
    },
    {
      id: 4,
      title: "Arabic Language Resources",
      description: "Collection of materials to help maintain and teach Arabic language to children.",
      category: "Language",
      type: "website",
      url: "#",
      downloadable: false,
      featured: true,
      tags: ["arabic", "language", "children", "education"],
      lastUpdated: "2024-12-10"
    },
    {
      id: 5,
      title: "Financial Planning for Immigrants",
      description: "Banking, credit, taxes, and financial literacy resources for new residents.",
      category: "Finance",
      type: "guide",
      url: "#",
      downloadable: true,
      featured: false,
      tags: ["banking", "credit", "taxes", "finance", "money"],
      lastUpdated: "2024-11-20"
    },
    {
      id: 6,
      title: "Cultural Adaptation Workshop",
      description: "Video series on adapting to American culture while preserving Algerian identity.",
      category: "Culture",
      type: "video",
      url: "#",
      downloadable: false,
      featured: true,
      tags: ["culture", "adaptation", "identity", "community"],
      lastUpdated: "2024-12-05"
    },
    {
      id: 7,
      title: "Employment Authorization Forms",
      description: "Essential forms and guides for work authorization in the United States.",
      category: "Employment",
      type: "form",
      url: "#",
      downloadable: true,
      featured: false,
      tags: ["work", "employment", "authorization", "forms"],
      lastUpdated: "2024-11-25"
    },
    {
      id: 8,
      title: "Housing and Rental Guide",
      description: "Complete guide to finding, renting, and purchasing housing in the United States.",
      category: "Housing",
      type: "guide",
      url: "#",
      downloadable: true,
      featured: false,
      tags: ["housing", "rental", "real estate", "apartments"],
      lastUpdated: "2024-11-10"
    },
    {
      id: 9,
      title: "Legal Aid Directory",
      description: "Directory of legal aid organizations and services for Algerian immigrants.",
      category: "Legal",
      type: "document",
      url: "#",
      downloadable: true,
      featured: true,
      tags: ["legal", "aid", "lawyers", "assistance"],
      lastUpdated: "2024-12-15"
    }
  ])

  const categories = [
    { id: 'all', name: 'All Resources', count: resources.length },
    { id: 'Immigration', name: 'Immigration', count: resources.filter(r => r.category === 'Immigration').length },
    { id: 'Education', name: 'Education', count: resources.filter(r => r.category === 'Education').length },
    { id: 'Healthcare', name: 'Healthcare', count: resources.filter(r => r.category === 'Healthcare').length },
    { id: 'Language', name: 'Language', count: resources.filter(r => r.category === 'Language').length },
    { id: 'Finance', name: 'Finance', count: resources.filter(r => r.category === 'Finance').length },
    { id: 'Culture', name: 'Culture', count: resources.filter(r => r.category === 'Culture').length },
    { id: 'Employment', name: 'Employment', count: resources.filter(r => r.category === 'Employment').length },
    { id: 'Housing', name: 'Housing', count: resources.filter(r => r.category === 'Housing').length },
    { id: 'Legal', name: 'Legal', count: resources.filter(r => r.category === 'Legal').length }
  ]

  const filteredResources = resources.filter(resource => {
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const featuredResources = resources.filter(resource => resource.featured)

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'document': return <DocumentIcon className="w-6 h-6 text-blue-600" />
      case 'website': return <GlobeIcon className="w-6 h-6 text-green-600" />
      case 'video': return <VideoIcon className="w-6 h-6 text-red-600" />
      case 'guide': return <ClipboardIcon className="w-6 h-6 text-purple-600" />
      case 'form': return <EditIcon className="w-6 h-6 text-orange-600" />
      default: return <BookOpenIcon className="w-6 h-6 text-gray-600" />
    }
  }

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Immigration': 'bg-blue-500',
      'Education': 'bg-green-500',
      'Healthcare': 'bg-red-500',
      'Language': 'bg-purple-500',
      'Finance': 'bg-yellow-500',
      'Culture': 'bg-pink-500',
      'Employment': 'bg-indigo-500',
      'Housing': 'bg-orange-500',
      'Legal': 'bg-gray-500'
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
                  <BookIcon />
                  <h1 className="text-5xl md:text-6xl font-bold text-gray-900 ml-4">
                    Community Resources
                  </h1>
                </div>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  Access essential guides, documents, and tools to help you navigate life in America while staying connected to your Algerian heritage.
                </p>
              </motion.div>
            </div>
          </section>

          {/* Search Section */}
          <section className="py-8 bg-white/80 backdrop-blur-sm">
            <div className="container mx-auto px-4">
              <motion.div
                className="max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search resources..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-6 py-4 pl-12 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                  />
                  <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Featured Resources */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <motion.h2
                className="text-3xl font-bold text-gray-900 mb-8 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                Featured Resources
              </motion.h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                {featuredResources.map((resource, index) => (
                  <motion.div
                    key={resource.id}
                    className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border-l-4 border-green-500"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center justify-center w-12 h-12 bg-gray-50 rounded-lg">
                        {getTypeIcon(resource.type)}
                      </div>
                      <span className={`px-3 py-1 text-white text-xs rounded-full ${getCategoryColor(resource.category)}`}>
                        {resource.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{resource.title}</h3>
                    <p className="text-gray-600 mb-4">{resource.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {resource.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Updated: {new Date(resource.lastUpdated).toLocaleDateString()}</span>
                      <motion.button
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {resource.downloadable ? 'Download' : 'View'}
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Categories */}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <motion.h2
                className="text-3xl font-bold text-gray-900 mb-8 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                Browse by Category
              </motion.h2>
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                {categories.map((category, index) => (
                  <motion.button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                      selectedCategory === category.id
                        ? 'bg-green-600 text-white shadow-lg scale-105'
                        : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                    }`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {category.name} ({category.count})
                  </motion.button>
                ))}
              </div>

              {/* Resources Grid */}
              <motion.div
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                {filteredResources.map((resource, index) => (
                  <motion.div
                    key={resource.id}
                    className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + (index % 6) * 0.1, duration: 0.6 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center justify-center w-10 h-10 bg-gray-50 rounded-lg">
                        {getTypeIcon(resource.type)}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-white text-xs rounded ${getCategoryColor(resource.category)}`}>
                          {resource.category}
                        </span>
                        {resource.downloadable && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                            Downloadable
                          </span>
                        )}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{resource.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm">{resource.description}</p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {resource.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-500">
                        {new Date(resource.lastUpdated).toLocaleDateString()}
                      </span>
                      <motion.button
                        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {resource.downloadable ? 'Download' : 'View'}
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {filteredResources.length === 0 && (
                <motion.div 
                  className="text-center py-16"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <p className="text-xl text-gray-600">No resources found matching your criteria.</p>
                  <motion.button
                    onClick={() => {
                      setSelectedCategory('all')
                      setSearchTerm('')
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
                <h2 className="text-4xl font-bold mb-6">Need Additional Resources?</h2>
                <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                  Can&apos;t find what you&apos;re looking for? Submit a request and our community team will help you find the resources you need.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    className="bg-white text-green-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Request Resource
                  </motion.button>
                  <motion.button
                    className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-white hover:text-green-600 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Contribute Resource
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default Resources
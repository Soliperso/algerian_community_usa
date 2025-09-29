'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import { FlagIcon } from '@/components/UIIcons'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced background with subtle pattern */}
      <div className="fixed inset-0 bg-gradient-to-br from-green-50 via-white to-red-50" />
      <div className="fixed inset-0 opacity-10">
        <div className="h-full w-full bg-green-100" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(22,163,74,0.15) 1px, transparent 0)',
          backgroundSize: '20px 20px'
        }} />
      </div>
      
      <div className="relative z-10">
        {/* Professional Navigation */}
        <Navigation />

        <main>
          {/* Enhanced Hero Section */}
          <section className="min-h-screen flex items-center justify-center text-center relative pt-20">
            <div className="container mx-auto px-6 relative z-10 max-w-7xl">
              {/* Cultural Greeting */}
              <div className="mb-12 animate-fade-in">
                <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-green-100 mb-8">
                  <span className="text-green-700 font-semibold">أهلاً وسهلاً</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-red-600 font-semibold">مرحبا</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-green-700 font-semibold">Azul</span>
                </div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-6 leading-tight">
                  <span className="bg-gradient-to-r from-green-700 via-gray-900 to-red-600 bg-clip-text text-transparent">
                    Algerian Community
                  </span>
                  <br />
                  <span className="text-gray-900">USA</span>
                </h1>

                {/* Arabic subtitle with better styling */}
                <div className="text-2xl md:text-3xl font-semibold text-red-600 mb-8 direction-rtl">
                  الجالية الجزائرية في أمريكا
                </div>
              </div>

              {/* Enhanced messaging */}
              <div className="mb-12 space-y-6">
                <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed font-medium">
                  Connecting <span className="text-green-700 font-bold">heritage</span> with 
                  <span className="text-red-600 font-bold"> opportunity</span>, building 
                  <span className="text-blue-700 font-bold"> bridges</span> across America.
                </p>
                
                <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                  From the Atlas Mountains to American cities — celebrating our roots while building our future together.
                </p>
              </div>

              {/* Enhanced Statistics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-16">
                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="text-4xl md:text-5xl font-bold text-green-700 mb-2">2500+</div>
                  <p className="text-gray-700 font-medium">Active Members</p>
                </div>
                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-red-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="text-4xl md:text-5xl font-bold text-red-600 mb-2">48</div>
                  <p className="text-gray-700 font-medium">US States</p>
                </div>
                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="text-4xl md:text-5xl font-bold text-blue-700 mb-2">75+</div>
                  <p className="text-gray-700 font-medium">Monthly Events</p>
                </div>
                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="text-4xl md:text-5xl font-bold text-green-700 mb-2">15</div>
                  <p className="text-gray-700 font-medium">Years Strong</p>
                </div>
              </div>

              {/* Enhanced Call-to-Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
                <button className="group relative bg-gradient-to-r from-green-700 to-green-600 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  <span className="relative z-10">Join Our Community</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
                <button className="group relative border-2 border-green-700 text-green-700 px-10 py-4 rounded-xl font-bold text-lg hover:bg-green-700 hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl">
                  <span className="relative z-10">Explore Events</span>
                </button>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="py-20 bg-white/80 backdrop-blur-sm">
            <div className="container mx-auto px-6 max-w-7xl">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Building Bridges, Creating <span className="text-green-700">Connections</span>
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Discover the tools and resources that bring our community together across America
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* Events Feature */}
                <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Cultural Events</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Join celebrations, cultural festivals, and community gatherings across the United States.
                  </p>
                </div>

                {/* Learning Feature */}
                <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Virtual Classrooms</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Learn Arabic, French, or explore Algerian history through our online education platform.
                  </p>
                </div>

                {/* Resources Feature */}
                <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Resource Library</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Access documents, guides, and resources to help you thrive in American society.
                  </p>
                </div>

                {/* Community Feature */}
                <div className="group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Community Chat</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Connect with fellow Algerians through our real-time chat and discussion forums.
                  </p>
                </div>
              </div>

              {/* Additional Features Row */}
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Verified Members</h4>
                  <p className="text-gray-600 text-sm">Secure community with verified Algerian-American members</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Mobile Ready</h4>
                  <p className="text-gray-600 text-sm">Access the community anywhere with our responsive platform</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Cultural Pride</h4>
                  <p className="text-gray-600 text-sm">Celebrate and preserve Algerian heritage and traditions</p>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Professional Footer */}
        <footer className="bg-gray-900 text-white">
          <div className="container mx-auto px-6 py-16 max-w-7xl">
            <div className="grid md:grid-cols-4 gap-12 mb-12">
              {/* Brand Section */}
              <div className="md:col-span-2">
                <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-green-400 to-red-400 bg-clip-text text-transparent">
                  Algerian Community USA
                </h3>
                <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
                  Connecting Algerians across America through culture, education, and community. 
                  Building bridges between heritage and opportunity.
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-500 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
                  </a>
                  <a href="#" className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a href="#" className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center hover:bg-purple-500 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.221.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.749-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-bold text-lg mb-6 text-green-400">Quick Links</h4>
                <ul className="space-y-3">
                  <li><a href="/events" className="text-gray-300 hover:text-green-400 transition-colors">Events</a></li>
                  <li><a href="/classrooms" className="text-gray-300 hover:text-green-400 transition-colors">Classrooms</a></li>
                  <li><a href="/resources" className="text-gray-300 hover:text-green-400 transition-colors">Resources</a></li>
                  <li><a href="/community" className="text-gray-300 hover:text-green-400 transition-colors">Community</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Membership</a></li>
                </ul>
              </div>

              {/* Support */}
              <div>
                <h4 className="font-bold text-lg mb-6 text-red-400">Support</h4>
                <ul className="space-y-3">
                  <li><a href="#" className="text-gray-300 hover:text-red-400 transition-colors">Help Center</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-red-400 transition-colors">Contact Us</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-red-400 transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-red-400 transition-colors">Terms of Service</a></li>
                  <li><a href="#" className="text-gray-300 hover:text-red-400 transition-colors">Accessibility</a></li>
                </ul>
              </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
              <div className="text-gray-400 mb-4 md:mb-0">
                <p>&copy; 2025 Algerian Community USA. All rights reserved.</p>
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                <span className="flex items-center"><FlagIcon className="w-4 h-4 mr-1 text-green-600" /> Made with pride for the Algerian diaspora</span>
                <span className="flex items-center"><FlagIcon className="w-4 h-4 mr-1 text-blue-600" /> Based in the United States</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
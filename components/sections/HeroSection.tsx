'use client'

import { useState } from 'react'
import { MagnifyingGlassIcon, PlayIcon } from '@heroicons/react/24/outline'
import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const { isAuthenticated } = useAuth()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Navigate to marketplace with search query
    window.location.href = `/marketplace?q=${encodeURIComponent(searchQuery)}`
  }

  return (
    <section className="pt-20 pb-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-500 bg-opacity-10 border border-primary-500 border-opacity-20 mb-8">
            <span className="text-xs font-medium text-primary-500">
              🚀 Now supporting all major quantum frameworks
            </span>
          </div>

          {/* Main headline */}
          <h1 className="text-display text-text-primary mb-6 max-w-4xl mx-auto leading-tight">
            The Universe of Quantum APIs,{' '}
            <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              Distilled
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-body-lg text-text-secondary mb-12 max-w-2xl mx-auto leading-relaxed">
            Discover, deploy, and monetize quantum computing resources. From cutting-edge algorithms 
            to enterprise-grade solutions, find everything you need for the quantum revolution.
          </p>

          {/* Search bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <form onSubmit={handleSearch} className="relative">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-6 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-tertiary" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search quantum APIs, algorithms, or models..."
                  className="w-full h-16 pl-16 pr-32 glass rounded-xl text-text-primary placeholder-text-tertiary focus:outline-none focus:border-primary-500 focus:shadow-focus transition-all duration-200"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 btn-primary px-6 py-2 text-sm"
                >
                  Search
                </button>
              </div>
            </form>
            
            {/* Search suggestions */}
            <div className="flex items-center justify-center space-x-4 mt-4 text-sm text-text-tertiary">
              <span>Popular:</span>
              {['Grover\'s Algorithm', 'VQE', 'QAOA', 'Quantum ML'].map((term) => (
                <button
                  key={term}
                  onClick={() => setSearchQuery(term)}
                  className="hover:text-primary-500 transition-colors duration-200"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16">
            <Link
              href={isAuthenticated ? "/marketplace" : "#auth"}
              className="btn-primary text-lg px-8 py-4"
            >
              {isAuthenticated ? 'Explore Marketplace' : 'Get Started Free'}
            </Link>
            
            <button className="flex items-center space-x-2 glass px-8 py-4 rounded-lg hover:bg-primary-500 hover:bg-opacity-10 transition-colors duration-200">
              <PlayIcon className="w-5 h-5 text-primary-500" />
              <span className="text-text-primary font-medium">Watch Demo</span>
            </button>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-h3 font-bold text-text-primary mb-1">1,247</div>
              <div className="text-sm text-text-secondary">Quantum APIs</div>
            </div>
            <div className="text-center">
              <div className="text-h3 font-bold text-text-primary mb-1">15,893</div>
              <div className="text-sm text-text-secondary">Active Developers</div>
            </div>
            <div className="text-center">
              <div className="text-h3 font-bold text-text-primary mb-1">$247K</div>
              <div className="text-sm text-text-secondary">Revenue Generated</div>
            </div>
            <div className="text-center">
              <div className="text-h3 font-bold text-text-primary mb-1">99.9%</div>
              <div className="text-sm text-text-secondary">Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
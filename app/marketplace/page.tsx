'use client'

import { useState } from 'react'
import { useQuantum } from '@/contexts/QuantumContext'
import { 
  MagnifyingGlassIcon, 
  FunnelIcon,
  AdjustmentsHorizontalIcon,
  StarIcon,
  PlayIcon,
  CurrencyDollarIcon,
  ClockIcon,
  BoltIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline'
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid'
import { AuthModal } from '@/components/ui/AuthModal'

const frameworkFilters = [
  { id: 'all', label: 'All Frameworks', count: 1247 },
  { id: 'qiskit', label: 'Qiskit', count: 456 },
  { id: 'cirq', label: 'Cirq', count: 298 },
  { id: 'pennylane', label: 'PennyLane', count: 187 },
  { id: 'braket', label: 'Braket', count: 156 },
  { id: 'qasm', label: 'QASM', count: 89 },
]

const categoryFilters = [
  { id: 'all', label: 'All Categories', count: 1247 },
  { id: 'search', label: 'Search', count: 234 },
  { id: 'optimization', label: 'Optimization', count: 189 },
  { id: 'ml', label: 'Machine Learning', count: 167 },
  { id: 'chemistry', label: 'Quantum Chemistry', count: 145 },
  { id: 'finance', label: 'Quantum Finance', count: 123 },
  { id: 'simulation', label: 'Simulation', count: 98 },
]

const priceFilters = [
  { id: 'free', label: 'Free', count: 456 },
  { id: 'paid', label: 'Paid', count: 678 },
  { id: 'enterprise', label: 'Enterprise', count: 113 },
]

const frameworkColors = {
  qiskit: 'bg-blue-500',
  cirq: 'bg-green-500',
  braket: 'bg-purple-500',
  pennylane: 'bg-orange-500',
  qasm: 'bg-gray-500'
}

const frameworkNames = {
  qiskit: 'Qiskit',
  cirq: 'Cirq',
  braket: 'Braket',
  pennylane: 'PennyLane',
  qasm: 'QASM'
}

function BenchmarkBadge({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-center space-x-1">
      <span className="text-xs text-text-tertiary">{label}:</span>
      <span className={`text-xs font-medium ${color}`}>{value}</span>
    </div>
  )
}

function CircuitCard({ circuit }: { circuit: any }) {
  const [authModalOpen, setAuthModalOpen] = useState(false)

  return (
    <div className="api-card group">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${frameworkColors[circuit.framework] || 'bg-gray-500'}`} />
          <span className="text-xs font-medium text-text-secondary uppercase tracking-wide">
            {frameworkNames[circuit.framework] || circuit.framework}
          </span>
        </div>
        
        <div className="flex items-center space-x-1">
          <StarIconSolid className="w-4 h-4 text-yellow-400" />
          <span className="text-xs text-text-secondary">4.8</span>
        </div>
      </div>

      <h3 className="text-h4 text-text-primary mb-2 group-hover:text-primary-500 transition-colors duration-200">
        {circuit.name}
      </h3>
      
      <p className="text-sm text-text-secondary mb-3">
        by {circuit.creator}
      </p>

      <p className="text-sm text-text-tertiary mb-4 line-clamp-2">
        {circuit.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {circuit.tags.slice(0, 3).map((tag: string) => (
          <span key={tag} className="px-2 py-1 bg-bg-surface-1 rounded text-xs text-text-secondary">
            {tag}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <BenchmarkBadge 
          label="Speed" 
          value={circuit.benchmarks.speed} 
          color="text-quantum-speed" 
        />
        <BenchmarkBadge 
          label="Accuracy" 
          value={circuit.benchmarks.accuracy} 
          color="text-quantum-accuracy" 
        />
        <BenchmarkBadge 
          label="Advantage" 
          value={circuit.benchmarks.quantumAdvantage} 
          color="text-quantum-advantage" 
        />
        <BenchmarkBadge 
          label="Efficiency" 
          value={circuit.benchmarks.circuitEfficiency} 
          color="text-quantum-efficiency" 
        />
      </div>

      <div className="flex items-center justify-between mb-4 text-xs text-text-tertiary">
        <div className="flex items-center space-x-1">
          <PlayIcon className="w-3 h-3" />
          <span>{circuit.usage.calls.toLocaleString()} calls</span>
        </div>
        <div className="flex items-center space-x-1">
          <CurrencyDollarIcon className="w-3 h-3" />
          <span>${circuit.usage.revenue.toFixed(2)} revenue</span>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-text-primary">
            ${circuit.price.amount}
          </span>
          <span className="text-xs text-text-tertiary">
            / {circuit.price.type}
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 rounded-lg bg-bg-surface-1 text-text-secondary hover:text-primary-500 transition-colors duration-200">
            <BoltIcon className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-lg bg-bg-surface-1 text-text-secondary hover:text-primary-500 transition-colors duration-200">
            <ShieldCheckIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <button 
          onClick={() => setAuthModalOpen(true)}
          className="flex-1 btn-primary py-2 text-sm"
        >
          Get API Key
        </button>
        <button className="px-4 py-2 glass rounded-lg text-text-secondary hover:text-primary-500 transition-colors duration-200">
          Preview
        </button>
      </div>

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  )
}

export default function MarketplacePage() {
  const { circuits } = useQuantum()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFramework, setActiveFramework] = useState('all')
  const [activeCategory, setActiveCategory] = useState('all')
  const [priceFilter, setPriceFilter] = useState('all')
  const [sortBy, setSortBy] = useState('popularity')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const filteredCircuits = circuits.filter(circuit => {
    const matchesSearch = circuit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         circuit.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         circuit.tags.some((tag: string) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesFramework = activeFramework === 'all' || circuit.framework === activeFramework
    const matchesCategory = activeCategory === 'all' || circuit.tags.some((tag: string) => 
      tag.toLowerCase().includes(activeCategory))
    
    const matchesPrice = priceFilter === 'all' || 
                        (priceFilter === 'free' && circuit.price.amount === 0) ||
                        (priceFilter === 'paid' && circuit.price.amount > 0 && circuit.price.type !== 'enterprise') ||
                        (priceFilter === 'enterprise' && circuit.price.type === 'enterprise')
    
    return matchesSearch && matchesFramework && matchesCategory && matchesPrice
  })

  const sortedCircuits = [...filteredCircuits].sort((a, b) => {
    switch (sortBy) {
      case 'popularity':
        return b.usage.calls - a.usage.calls
      case 'revenue':
        return b.usage.revenue - a.usage.revenue
      case 'rating':
        return b.benchmarks.accuracy - a.benchmarks.accuracy
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      case 'price-low':
        return a.price.amount - b.price.amount
      case 'price-high':
        return b.price.amount - a.price.amount
      default:
        return 0
    }
  })

  return (
    <div className="pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-h2 text-text-primary mb-4">
            Quantum API Marketplace
          </h1>
          <p className="text-body-lg text-text-secondary">
            Discover and deploy quantum computing APIs from researchers and enterprises worldwide
          </p>
        </div>

        {/* Search and filters */}
        <div className="mb-8">
          {/* Search bar */}
          <div className="relative mb-6">
            <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-tertiary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search quantum APIs, algorithms, or models..."
              className="input-primary pl-12 pr-4 w-full"
            />
          </div>

          {/* Filter tabs */}
          <div className="space-y-4">
            {/* Framework filters */}
            <div>
              <h3 className="text-sm font-medium text-text-primary mb-3">Framework</h3>
              <div className="flex flex-wrap gap-2">
                {frameworkFilters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFramework(filter.id)}
                    className={`filter-pill ${activeFramework === filter.id ? 'active' : ''}`}
                  >
                    {filter.label} ({filter.count})
                  </button>
                ))}
              </div>
            </div>

            {/* Category filters */}
            <div>
              <h3 className="text-sm font-medium text-text-primary mb-3">Category</h3>
              <div className="flex flex-wrap gap-2">
                {categoryFilters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveCategory(filter.id)}
                    className={`filter-pill ${activeCategory === filter.id ? 'active' : ''}`}
                  >
                    {filter.label} ({filter.count})
                  </button>
                ))}
              </div>
            </div>

            {/* Price filters */}
            <div>
              <h3 className="text-sm font-medium text-text-primary mb-3">Pricing</h3>
              <div className="flex flex-wrap gap-2">
                {priceFilters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setPriceFilter(filter.id)}
                    className={`filter-pill ${priceFilter === filter.id ? 'active' : ''}`}
                  >
                    {filter.label} ({filter.count})
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sort and view options */}
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-border-subtle">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-text-secondary">
                {sortedCircuits.length} APIs found
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-primary py-2 text-sm"
              >
                <option value="popularity">Most Popular</option>
                <option value="revenue">Highest Revenue</option>
                <option value="rating">Best Rated</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              
              <div className="flex items-center space-x-1 border border-border-default rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1 rounded ${viewMode === 'grid' ? 'bg-primary-500 text-white' : 'text-text-secondary'}`}
                >
                  <AdjustmentsHorizontalIcon className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1 rounded ${viewMode === 'list' ? 'bg-primary-500 text-white' : 'text-text-secondary'}`}
                >
                  <FunnelIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results grid */}
        <div className={`grid gap-8 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
            : 'grid-cols-1'
        }`}>
          {sortedCircuits.map((circuit) => (
            <CircuitCard key={circuit.id} circuit={circuit} />
          ))}
        </div>

        {/* Empty state */}
        {sortedCircuits.length === 0 && (
          <div className="text-center py-12">
            <CubeIcon className="w-16 h-16 text-text-tertiary mx-auto mb-4" />
            <h3 className="text-h4 text-text-primary mb-2">No APIs found</h3>
            <p className="text-text-secondary mb-6">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
            <button
              onClick={() => {
                setSearchQuery('')
                setActiveFramework('all')
                setActiveCategory('all')
                setPriceFilter('all')
              }}
              className="btn-primary"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Load more */}
        {sortedCircuits.length > 0 && sortedCircuits.length >= 12 && (
          <div className="text-center mt-12">
            <button className="btn-primary px-8 py-4">
              Load More APIs
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
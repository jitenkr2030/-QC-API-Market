'use client'

import { useQuantum } from '@/contexts/QuantumContext'
import Link from 'next/link'
import { 
  StarIcon, 
  PlayIcon, 
  CurrencyDollarIcon,
  BoltIcon,
  ShieldCheckIcon,
  ClockIcon
} from '@heroicons/react/24/outline'
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid'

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
  pennylylane: 'PennyLane',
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

export function MarketplacePreview() {
  const { circuits } = useQuantum()

  // Show top 3 circuits as preview
  const featuredCircuits = circuits.slice(0, 3)

  return (
    <section className="py-20 lg:py-32 bg-bg-surface-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-500 bg-opacity-10 border border-primary-500 border-opacity-20 mb-6">
            <span className="text-xs font-medium text-primary-500">
              🔥 Trending APIs
            </span>
          </div>
          
          <h2 className="text-h2 text-text-primary mb-6 max-w-3xl mx-auto">
            Discover quantum solutions from{' '}
            <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              top researchers
            </span>
          </h2>
          
          <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
            Browse our curated collection of quantum APIs, from experimental research 
            to production-ready enterprise solutions.
          </p>
        </div>

        {/* Circuit cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredCircuits.map((circuit) => (
            <div key={circuit.id} className="api-card group">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${frameworkColors[circuit.framework] || 'bg-gray-500'}`} />
                  <span className="text-xs font-medium text-text-secondary uppercase tracking-wide">
                    {circuit.framework}
                  </span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <StarIconSolid className="w-4 h-4 text-yellow-400" />
                  <span className="text-xs text-text-secondary">4.8</span>
                </div>
              </div>

              {/* Title and creator */}
              <h3 className="text-h4 text-text-primary mb-2 group-hover:text-primary-500 transition-colors duration-200">
                {circuit.name}
              </h3>
              
              <p className="text-sm text-text-secondary mb-3">
                by {circuit.creator}
              </p>

              {/* Description */}
              <p className="text-sm text-text-tertiary mb-4 line-clamp-2">
                {circuit.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {circuit.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="px-2 py-1 bg-bg-surface-1 rounded text-xs text-text-secondary">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Benchmarks */}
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

              {/* Usage stats */}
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

              {/* Price and actions */}
              <div className="flex items-center justify-between">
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

              {/* Status indicator */}
              <div className="mt-3 pt-3 border-t border-border-subtle flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${
                    circuit.status === 'active' ? 'bg-quantum-speed' :
                    circuit.status === 'beta' ? 'bg-quantum-efficiency' :
                    'bg-red-400'
                  }`} />
                  <span className="text-xs text-text-tertiary capitalize">
                    {circuit.status}
                  </span>
                </div>
                
                <div className="flex items-center space-x-1 text-xs text-text-tertiary">
                  <ClockIcon className="w-3 h-3" />
                  <span>v{circuit.version}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center">
          <Link 
            href="/marketplace"
            className="btn-primary text-lg px-8 py-4"
          >
            Explore Full Marketplace
          </Link>
          
          <p className="text-sm text-text-tertiary mt-4">
            Browse 1,247+ quantum APIs from researchers and enterprises worldwide
          </p>
        </div>
      </div>
    </section>
  )
}
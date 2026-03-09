'use client'

import { motion } from 'framer-motion'
import { QuantumBackend } from '../contexts/QuantumContext'
import { 
  Cpu, 
  Zap, 
  Shield, 
  Globe, 
  ChevronRight, 
  CheckCircle,
  AlertCircle,
  Clock,
  Layers
} from 'lucide-react'

interface ProviderCardProps {
  provider: {
    id: string
    name: string
    description: string
    logo?: string
    status: 'active' | 'beta' | 'coming_soon'
    regions: string[]
    features: string[]
    backends: QuantumBackend[]
  }
  onSelect: (providerId: string) => void
}

export default function ProviderCard({ provider, onSelect }: ProviderCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500/20 text-green-400 border-green-500/30'
      case 'beta':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
      case 'coming_soon':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30'
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  const getBackendTypeIcon = (type: string) => {
    switch (type) {
      case 'qpu':
        return <Cpu className="w-4 h-4" />
      case 'simulator':
        return <Layers className="w-4 h-4" />
      default:
        return <Zap className="w-4 h-4" />
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="glass-card rounded-2xl p-6 hover:quantum-glow transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold text-white">{provider.name}</h3>
            <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(provider.status)}`}>
              {provider.status.toUpperCase()}
            </span>
          </div>
          <p className="text-gray-400 text-sm">{provider.description}</p>
        </div>
      </div>

      {/* Features */}
      <div className="flex flex-wrap gap-2 mb-6">
        {provider.features.slice(0, 4).map((feature, index) => (
          <span 
            key={index}
            className="px-3 py-1 text-xs bg-primary-500/10 text-primary-400 rounded-full border border-primary-500/20"
          >
            {feature.replace(/_/g, ' ')}
          </span>
        ))}
      </div>

      {/* Backends */}
      <div className="space-y-3 mb-6">
        <h4 className="text-sm font-semibold text-white flex items-center gap-2">
          <Layers className="w-4 h-4" />
          Available Backends
        </h4>
        <div className="grid gap-2">
          {provider.backends.slice(0, 3).map((backend) => (
            <div 
              key={backend.id}
              className="flex items-center justify-between p-3 bg-bg-surface-2 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${
                  backend.type === 'qpu' 
                    ? 'bg-blue-500/20 text-blue-400' 
                    : 'bg-purple-500/20 text-purple-400'
                }`}>
                  {getBackendTypeIcon(backend.type)}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{backend.name}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span>{backend.qubits} qubits</span>
                    <span>•</span>
                    <span className={`flex items-center gap-1 ${
                      backend.status === 'online' ? 'text-green-400' : 'text-yellow-400'
                    }`}>
                      {backend.status === 'online' ? (
                        <CheckCircle className="w-3 h-3" />
                      ) : (
                        <AlertCircle className="w-3 h-3" />
                      )}
                      {backend.status}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-white">
                  {backend.pricing.amount === 0 ? (
                    <span className="text-green-400">FREE</span>
                  ) : (
                    <>
                      {backend.pricing.currency} {backend.pricing.amount}
                      <span className="text-xs text-gray-400">/{backend.pricing.unit}</span>
                    </>
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Regions */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
        <Globe className="w-4 h-4" />
        <span>Available in: {provider.regions.join(', ')}</span>
      </div>

      {/* Action */}
      <button
        onClick={() => onSelect(provider.id)}
        className="w-full py-3 px-4 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all"
      >
        Explore {provider.name}
        <ChevronRight className="w-4 h-4" />
      </button>
    </motion.div>
  )
}

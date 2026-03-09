'use client'

import { motion } from 'framer-motion'
import { useQuantum } from '../contexts/QuantumContext'
import ProviderCard from './ProviderCard'
import { QuantumProvider } from '../lib/providers'
import { Rocket, Server, Cpu, Sparkles } from 'lucide-react'

export default function ProvidersSection() {
  const { providers, backends } = useQuantum()

  const handleSelectProvider = (providerId: string) => {
    // Navigate to marketplace with provider filter
    window.location.href = `/marketplace?provider=${providerId}`
  }

  // Get Origin Quantum specifically
  const originQuantum = providers.find(p => p.id === 'origin_quantum')

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 rounded-full border border-primary-500/20 mb-6">
            <Server className="w-4 h-4 text-primary-400" />
            <span className="text-sm font-medium text-primary-400">Quantum Infrastructure</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Powered by Leading{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400">
              Quantum Providers
            </span>
          </h2>
          
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Access real quantum computers and advanced simulators from the world's top quantum computing providers
          </p>
        </motion.div>

        {/* Origin Quantum Featured Section */}
        {originQuantum && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
              {/* Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 via-purple-500/10 to-transparent" />
              <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
              
              <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl">
                      <Cpu className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">{originQuantum.name}</h3>
                      <p className="text-primary-400">Origin Quantum (本源量子)</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 mb-6">
                    {originQuantum.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-3 mb-8">
                    {originQuantum.features.map((feature, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 text-sm bg-white/10 text-white rounded-full border border-white/20"
                      >
                        {feature.replace(/_/g, ' ')}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <p className="text-3xl font-bold text-white">72</p>
                      <p className="text-sm text-gray-400">Qubits (Wukong)</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <p className="text-3xl font-bold text-white">4</p>
                      <p className="text-sm text-gray-400">Simulator Types</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <p className="text-3xl font-bold text-white">80%+</p>
                      <p className="text-sm text-gray-400">Domestic Components</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <p className="text-3xl font-bold text-white">Global</p>
                      <p className="text-sm text-gray-400">User Access</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary-400" />
                    Available Backends
                  </h4>
                  <div className="space-y-3">
                    {originQuantum.backends.map((backend) => (
                      <div 
                        key={backend.id}
                        className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-primary-500/50 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium text-white">{backend.name}</p>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            backend.type === 'qpu' 
                              ? 'bg-blue-500/20 text-blue-400' 
                              : 'bg-purple-500/20 text-purple-400'
                          }`}>
                            {backend.type.toUpperCase()}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-400">{backend.qubits} qubits</span>
                          <span className="text-primary-400 font-semibold">
                            {backend.pricing.amount === 0 
                              ? 'FREE' 
                              : `${backend.pricing.currency} ${backend.pricing.amount}/${backend.pricing.unit}`
                            }
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Other Providers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {providers.filter(p => p.id !== 'origin_quantum').map((provider, index) => (
            <motion.div
              key={provider.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProviderCard 
                provider={{
                  ...provider,
                  backends: backends.filter(b => b.providerId === provider.id)
                }}
                onSelect={handleSelectProvider}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-2xl border border-white/20 flex items-center gap-2 mx-auto transition-all">
            <Rocket className="w-5 h-5" />
            View All Providers
          </button>
        </motion.div>
      </div>
    </section>
  )
}

'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useAuth } from './AuthContext'

export interface QuantumCircuit {
  id: string
  name: string
  description: string
  framework: 'qiskit' | 'cirq' | 'braket' | 'pennylane' | 'qasm'
  code: string
  qubits: number
  gates: number
  depth: number
  creator: string
  price: {
    type: 'per-call' | 'subscription' | 'enterprise'
    amount: number
    currency: string
  }
  benchmarks: {
    speed: number
    accuracy: number
    quantumAdvantage: number
    circuitEfficiency: number
    noiseTolerance: number
  }
  usage: {
    calls: number
    revenue: number
  }
  tags: string[]
  status: 'active' | 'deprecated' | 'beta'
  version: string
  createdAt: Date
  updatedAt: Date
}

export interface QuantumModel {
  id: string
  name: string
  type: 'ml' | 'optimization' | 'chemistry' | 'finance' | 'search'
  framework: string
  description: string
  performance: {
    accuracy: number
    speed: number
    memoryUsage: number
  }
  requirements: {
    qubits: number
    minShots: number
    backend: string[]
  }
  pricing: {
    model: string
    amount: number
    currency: string
  }
}

export interface QuantumAnalytics {
  totalAPIs: number
  totalUsers: number
  totalRevenue: number
  apiUsage: {
    date: string
    calls: number
    revenue: number
  }[]
  popularFrameworks: {
    framework: string
    count: number
    growth: number
  }[]
  topPerformers: {
    id: string
    name: string
    calls: number
    revenue: number
  }[]
}

interface QuantumContextType {
  circuits: QuantumCircuit[]
  models: QuantumModel[]
  analytics: QuantumAnalytics | null
  selectedCircuit: QuantumCircuit | null
  loading: boolean
  searchQuery: string
  filters: {
    framework: string[]
    priceType: string[]
    category: string[]
    priceRange: [number, number]
  }
  setSearchQuery: (query: string) => void
  setFilters: (filters: Partial<QuantumContextType['filters']>) => void
  selectCircuit: (circuit: QuantumCircuit | null) => void
  createCircuit: (circuit: Omit<QuantumCircuit, 'id' | 'createdAt' | 'updatedAt' | 'usage'>) => Promise<QuantumCircuit>
  updateCircuit: (id: string, updates: Partial<QuantumCircuit>) => Promise<boolean>
  deleteCircuit: (id: string) => Promise<boolean>
  deployCircuit: (id: string) => Promise<{ apiUrl: string; documentation: string }>
  runCircuit: (id: string, parameters: Record<string, any>) => Promise<any>
  simulateCircuit: (code: string, backend: string) => Promise<{ result: any; metrics: any }>
  generateAPI: (circuitId: string) => Promise<{
    restApi: string
    graphql: string
    sdk: string
    documentation: string
  }>
}

const QuantumContext = createContext<QuantumContextType | undefined>(undefined)

export function QuantumProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [circuits, setCircuits] = useState<QuantumCircuit[]>([])
  const [models, setModels] = useState<QuantumModel[]>([])
  const [analytics, setAnalytics] = useState<QuantumAnalytics | null>(null)
  const [selectedCircuit, setSelectedCircuit] = useState<QuantumCircuit | null>(null)
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFiltersState] = useState<QuantumContextType['filters']>({
    framework: [],
    priceType: [],
    category: [],
    priceRange: [0, 1000]
  })

  // Mock data initialization
  useEffect(() => {
    const mockCircuits: QuantumCircuit[] = [
      {
        id: '1',
        name: 'Grover\'s Search Algorithm',
        description: 'Optimal quantum search algorithm for unstructured databases',
        framework: 'qiskit',
        code: 'from qiskit import QuantumCircuit, Aer, execute\n# Implementation here',
        qubits: 4,
        gates: 8,
        depth: 12,
        creator: 'Quantum Labs Inc',
        price: { type: 'per-call', amount: 0.05, currency: 'USD' },
        benchmarks: {
          speed: 9.2,
          accuracy: 9.8,
          quantumAdvantage: 9.5,
          circuitEfficiency: 8.7,
          noiseTolerance: 7.3
        },
        usage: { calls: 15420, revenue: 771.00 },
        tags: ['search', 'optimization', 'database'],
        status: 'active',
        version: '1.2.0',
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-11-20')
      },
      {
        id: '2',
        name: 'Quantum Variational Classifier',
        description: 'Hybrid quantum-classical machine learning classifier',
        framework: 'pennylane',
        code: 'import pennylane as qml\n# VQC implementation',
        qubits: 6,
        gates: 15,
        depth: 20,
        creator: 'ML Quantum Team',
        price: { type: 'subscription', amount: 29.99, currency: 'USD' },
        benchmarks: {
          speed: 8.1,
          accuracy: 9.1,
          quantumAdvantage: 8.8,
          circuitEfficiency: 7.9,
          noiseTolerance: 8.2
        },
        usage: { calls: 8930, revenue: 1348.50 },
        tags: ['machine-learning', 'classification', 'hybrid'],
        status: 'active',
        version: '2.1.0',
        createdAt: new Date('2024-03-10'),
        updatedAt: new Date('2024-11-18')
      },
      {
        id: '3',
        name: 'Quantum Chemistry VQE',
        description: 'Variational Quantum Eigensolver for molecular ground states',
        framework: 'qiskit',
        code: 'from qiskit.chemistry import FermionicOperator\n# VQE implementation',
        qubits: 12,
        gates: 45,
        depth: 80,
        creator: 'ChemQuantum Research',
        price: { type: 'enterprise', amount: 299.99, currency: 'USD' },
        benchmarks: {
          speed: 6.5,
          accuracy: 9.9,
          quantumAdvantage: 9.7,
          circuitEfficiency: 6.8,
          noiseTolerance: 5.9
        },
        usage: { calls: 2340, revenue: 701.76 },
        tags: ['chemistry', 'vqe', 'molecular'],
        status: 'beta',
        version: '0.9.0',
        createdAt: new Date('2024-05-22'),
        updatedAt: new Date('2024-11-22')
      }
    ]

    const mockAnalytics: QuantumAnalytics = {
      totalAPIs: 1247,
      totalUsers: 15893,
      totalRevenue: 247639.50,
      apiUsage: [
        { date: '2024-11-18', calls: 12450, revenue: 1245.00 },
        { date: '2024-11-19', calls: 13280, revenue: 1328.00 },
        { date: '2024-11-20', calls: 14890, revenue: 1489.00 },
        { date: '2024-11-21', calls: 15670, revenue: 1567.00 },
        { date: '2024-11-22', calls: 16920, revenue: 1692.00 },
        { date: '2024-11-23', calls: 17540, revenue: 1754.00 },
        { date: '2024-11-24', calls: 18230, revenue: 1823.00 }
      ],
      popularFrameworks: [
        { framework: 'Qiskit', count: 456, growth: 12.5 },
        { framework: 'Cirq', count: 298, growth: 8.3 },
        { framework: 'PennyLane', count: 187, growth: 15.7 },
        { framework: 'Braket', count: 156, growth: 6.9 },
        { framework: 'QASM', count: 89, growth: 3.2 }
      ],
      topPerformers: [
        { id: '1', name: 'Grover\'s Search Algorithm', calls: 15420, revenue: 771.00 },
        { id: '4', name: 'Quantum Annealing TSP Solver', calls: 12890, revenue: 1933.50 },
        { id: '2', name: 'Variational Classifier', calls: 8930, revenue: 1348.50 }
      ]
    }

    setCircuits(mockCircuits)
    setAnalytics(mockAnalytics)
  }, [])

  const setFilters = (newFilters: Partial<QuantumContextType['filters']>) => {
    setFiltersState(prev => ({ ...prev, ...newFilters }))
  }

  const selectCircuit = (circuit: QuantumCircuit | null) => {
    setSelectedCircuit(circuit)
  }

  const createCircuit = async (circuitData: Omit<QuantumCircuit, 'id' | 'createdAt' | 'updatedAt' | 'usage'>): Promise<QuantumCircuit> => {
    const newCircuit: QuantumCircuit = {
      ...circuitData,
      id: Math.random().toString(36).substr(2, 9),
      usage: { calls: 0, revenue: 0 },
      createdAt: new Date(),
      updatedAt: new Date()
    }
    
    setCircuits(prev => [newCircuit, ...prev])
    return newCircuit
  }

  const updateCircuit = async (id: string, updates: Partial<QuantumCircuit>): Promise<boolean> => {
    try {
      setCircuits(prev => prev.map(circuit => 
        circuit.id === id 
          ? { ...circuit, ...updates, updatedAt: new Date() }
          : circuit
      ))
      return true
    } catch (error) {
      console.error('Failed to update circuit:', error)
      return false
    }
  }

  const deleteCircuit = async (id: string): Promise<boolean> => {
    try {
      setCircuits(prev => prev.filter(circuit => circuit.id !== id))
      if (selectedCircuit?.id === id) {
        setSelectedCircuit(null)
      }
      return true
    } catch (error) {
      console.error('Failed to delete circuit:', error)
      return false
    }
  }

  const deployCircuit = async (id: string): Promise<{ apiUrl: string; documentation: string }> => {
    // Simulate deployment
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    return {
      apiUrl: `https://api.qmarket.com/v1/circuits/${id}`,
      documentation: `https://docs.qmarket.com/circuits/${id}`
    }
  }

  const runCircuit = async (id: string, parameters: Record<string, any>): Promise<any> => {
    // Simulate quantum circuit execution
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    return {
      result: Array.from({ length: 1024 }, (_, i) => ({
        state: i.toString(2).padStart(4, '0'),
        probability: Math.random() * 0.1
      })),
      executionTime: 0.234,
      backend: 'quantum_simulator'
    }
  }

  const simulateCircuit = async (code: string, backend: string): Promise<{ result: any; metrics: any }> => {
    // Simulate circuit simulation
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    return {
      result: { measurements: [0, 1, 0, 1], fidelity: 0.987 },
      metrics: {
        qubits: 4,
        gates: 8,
        depth: 12,
        fidelity: 0.987,
        executionTime: 0.156
      }
    }
  }

  const generateAPI = async (circuitId: string): Promise<{
    restApi: string
    graphql: string
    sdk: string
    documentation: string
  }> => {
    // Simulate API generation
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    return {
      restApi: `https://api.qmarket.com/v1/circuits/${circuitId}`,
      graphql: `https://api.qmarket.com/graphql`,
      sdk: `https://github.com/qmarket/sdk-js`,
      documentation: `https://docs.qmarket.com/circuits/${circuitId}`
    }
  }

  const value: QuantumContextType = {
    circuits,
    models,
    analytics,
    selectedCircuit,
    loading,
    searchQuery,
    filters,
    setSearchQuery,
    setFilters,
    selectCircuit,
    createCircuit,
    updateCircuit,
    deleteCircuit,
    deployCircuit,
    runCircuit,
    simulateCircuit,
    generateAPI
  }

  return (
    <QuantumContext.Provider value={value}>
      {children}
    </QuantumContext.Provider>
  )
}

export function useQuantum() {
  const context = useContext(QuantumContext)
  if (context === undefined) {
    throw new Error('useQuantum must be used within a QuantumProvider')
  }
  return context
}
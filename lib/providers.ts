/**
 * Quantum Provider Configuration
 * 
 * Central registry of all quantum computing providers available on Q-Market
 * Includes: IBM Quantum, Amazon Braket, Origin Quantum, IonQ, Rigetti, and internal simulators
 */

import { ORIGIN_QUANTUM_BACKENDS, OriginQuantumBackend } from './originQuantum';

export type ProviderTier = 'free' | 'standard' | 'pro' | 'enterprise';
export type BackendType = 'qpu' | 'simulator' | 'hybrid';

export interface QuantumProvider {
  id: string;
  name: string;
  description: string;
  logo: string;
  website: string;
  documentation: string;
  status: 'active' | 'beta' | 'coming_soon';
  regions: string[];
  backends: ProviderBackend[];
  authType: 'api_key' | 'oauth' | 'managed';
  features: string[];
}

export interface ProviderBackend {
  id: string;
  providerId: string;
  name: string;
  type: BackendType;
  qubits: number;
  qubitsTechnology: 'superconducting' | 'trapped_ion' | 'photonic' | 'neutral_rydberg';
  status: 'online' | 'calibration' | 'offline' | 'maintenance';
  pricing: {
    model: 'free' | 'pay_per_use' | 'subscription';
    amount: number;
    currency: 'USD' | 'CNY' | 'EUR';
    unit: 'per_shot' | 'per_minute' | 'per_job' | 'monthly';
  };
  specifications: {
    maxQubits: number;
    maxCircuitDepth: number;
    maxShots: number;
    avgQueueTime: number; // in seconds
    avgExecutionTime: number; // in milliseconds
    fidelity: number;
    connectivity: 'linear' | 'grid' | 'all_to_all' | 'custom';
  };
  supportedLanguages: string[];
  categories: string[];
}

// Quantum Providers Registry
export const QUANTUM_PROVIDERS: QuantumProvider[] = [
  {
    id: 'origin_quantum',
    name: 'Origin Quantum (本源量子)',
    description: 'China\'s leading quantum computing provider with 72-qubit "Wukong" superconducting quantum computer',
    logo: '/providers/origin-quantum.png',
    website: 'https://www.originqc.com.cn',
    documentation: 'https://docs.originqc.com.cn',
    status: 'active',
    regions: ['China', 'Asia Pacific'],
    backends: ORIGIN_QUANTUM_BACKENDS.map(backend => ({
      id: backend.id,
      providerId: 'origin_quantum',
      name: backend.name,
      type: backend.type as BackendType,
      qubits: backend.qubits,
      qubitsTechnology: 'superconducting',
      status: backend.status,
      pricing: {
        model: backend.pricing.unit === 'per_shot' ? 'pay_per_use' : 'subscription',
        amount: backend.pricing.amount,
        currency: backend.pricing.currency,
        unit: backend.pricing.unit === 'per_shot' ? 'per_shot' : 'per_minute',
      },
      specifications: {
        maxQubits: backend.qubits,
        maxCircuitDepth: 1000,
        maxShots: 10000,
        avgQueueTime: 300,
        avgExecutionTime: 500,
        fidelity: 0.99,
        connectivity: 'all_to_all',
      },
      supportedLanguages: ['QASM', 'QRunes', 'QPanda', 'Python', 'C++'],
      categories: ['quantum_algorithms', 'quantum_ml', 'quantum_chemistry'],
    })),
    authType: 'api_key',
    features: [
      'real_quantum_hardware',
      'quantum_simulators',
      'quantum_ml',
      'fusion_computing',
      'noise_modeling',
    ],
  },
  {
    id: 'ibm_quantum',
    name: 'IBM Quantum',
    description: 'Industry-leading quantum computing with largest fleet of quantum systems',
    logo: '/providers/ibm.png',
    website: 'https://quantum-computing.ibm.com',
    documentation: 'https://qiskit.org/documentation',
    status: 'active',
    regions: ['Global'],
    backends: [
      {
        id: 'ibm_washington',
        providerId: 'ibm_quantum',
        name: 'IBM Washington',
        type: 'qpu',
        qubits: 127,
        qubitsTechnology: 'superconducting',
        status: 'online',
        pricing: { model: 'free', amount: 0, currency: 'USD', unit: 'per_shot' },
        specifications: {
          maxQubits: 127,
          maxCircuitDepth: 5000,
          maxShots: 100000,
          avgQueueTime: 600,
          avgExecutionTime: 200,
          fidelity: 0.99,
          connectivity: 'heavy_hex',
        },
        supportedLanguages: ['QASM', 'Qiskit', 'Python', 'Cirq'],
        categories: ['quantum_algorithms', 'quantum_ml', 'quantum_optimization'],
      },
    ],
    authType: 'managed',
    features: ['real_quantum_hardware', 'quantum_simulators', 'qiskit_integration'],
  },
  {
    id: 'amazon_braket',
    name: 'Amazon Braket',
    description: 'Fully managed quantum computing service from AWS',
    logo: '/providers/aws-braket.png',
    website: 'https://aws.amazon.com/braket',
    documentation: 'https://docs.aws.amazon.com/braket',
    status: 'active',
    regions: ['US', 'EU'],
    backends: [
      {
        id: 'braket_sv1',
        providerId: 'amazon_braket',
        name: 'SV1 (State Vector Simulator',
        type: 'simulator',
        qubits: 34,
        qubitsTechnology: 'simulator',
        status: 'online',
        pricing: { model: 'pay_per_use', amount: 0.30, currency: 'USD', unit: 'per_minute' },
        specifications: {
          maxQubits: 34,
          maxCircuitDepth: 100,
          maxShots: 10000,
          avgQueueTime: 10,
          avgExecutionTime: 100,
          fidelity: 1.0,
          connectivity: 'all_to_all',
        },
        supportedLanguages: ['QASM', 'PennyLane', 'Cirq', 'Python'],
        categories: ['quantum_algorithms', 'quantum_ml'],
      },
    ],
    authType: 'api_key',
    features: ['quantum_simulators', 'hybrid_algorithms', 'pennylane_integration'],
  },
];

// Helper functions
export function getProviderById(id: string): QuantumProvider | undefined {
  return QUANTUM_PROVIDERS.find(p => p.id === id);
}

export function getBackendById(backendId: string): ProviderBackend | undefined {
  for (const provider of QUANTUM_PROVIDERS) {
    const backend = provider.backends.find(b => b.id === backendId);
    if (backend) return backend;
  }
  return undefined;
}

export function getProvidersByTier(tier: ProviderTier): QuantumProvider[] {
  return QUANTUM_PROVIDERS.filter(p => 
    p.backends.some(b => b.pricing.model === tier || 
      (tier === 'free' && b.pricing.amount === 0))
  );
}

export function getSimulators(): ProviderBackend[] {
  const simulators: ProviderBackend[] = [];
  for (const provider of QUANTUM_PROVIDERS) {
    simulators.push(...provider.backends.filter(b => b.type === 'simulator'));
  }
  return simulators;
}

export function getQPUs(): ProviderBackend[] {
  const qpus: ProviderBackend[] = [];
  for (const provider of QUANTUM_PROVIDERS) {
    qpus.push(...provider.backends.filter(b => b.type === 'qpu'));
  }
  return qpus;
}

export default QUANTUM_PROVIDERS;

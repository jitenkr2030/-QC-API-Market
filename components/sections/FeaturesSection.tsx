import { 
  CubeIcon, 
  CogIcon, 
  CurrencyDollarIcon, 
  ChartBarIcon, 
  DocumentTextIcon, 
  BadgeCheckIcon,
  CodeBracketIcon,
  BuildingOfficeIcon,
  WrenchScrewdriverIcon
} from '@heroicons/react/24/outline'

const features = [
  {
    icon: CogIcon,
    title: 'API Hosting Engine (Q-Host)',
    description: 'Automatically hosts quantum circuits, ML models, and hybrid QML pipelines with 1-click deployment and auto-scaling.',
    color: 'text-blue-500'
  },
  {
    icon: CodeBracketIcon,
    title: 'Auto-Generate API',
    description: 'Instantly creates REST API endpoints, GraphQL endpoints, SDK wrappers, and documentation for any circuit.',
    color: 'text-green-500'
  },
  {
    icon: CurrencyDollarIcon,
    title: 'Pricing & Monetization',
    description: 'Multiple pricing models including per-call, subscription, enterprise licensing, and revenue sharing.',
    color: 'text-purple-500'
  },
  {
    icon: CurrencyDollarIcon,
    title: 'Revenue Sharing Model',
    description: 'Fair 70/30 split for creators with premium options for enterprise and high-volume creators.',
    color: 'text-yellow-500'
  },
  {
    icon: DocumentTextIcon,
    title: 'Discovery Portal',
    description: 'Like "GitHub + HuggingFace + RapidAPI" for quantum with advanced search and filtering.',
    color: 'text-indigo-500'
  },
  {
    icon: BadgeCheckIcon,
    title: 'Quantum Benchmark Badges',
    description: 'Automatic ratings for Speed, Accuracy, Quantum Advantage, Circuit Efficiency, and Noise Tolerance.',
    color: 'text-pink-500'
  },
  {
    icon: CubeIcon,
    title: 'Version Control (Q-Git)',
    description: 'Full version control for circuits, training data, optimizers, and qubit noise models.',
    color: 'text-cyan-500'
  },
  {
    icon: BuildingOfficeIcon,
    title: 'Enterprise Gateways',
    description: 'Integration with AWS, GCP, Azure, OCI, and Kubernetes clusters for enterprise deployment.',
    color: 'text-red-500'
  },
  {
    icon: WrenchScrewdriverIcon,
    title: 'Developer Studio',
    description: 'Analytics dashboard, usage charts, revenue tracking, and automatic scaling for creators.',
    color: 'text-orange-500'
  }
]

const frameworks = [
  { name: 'Qiskit', logo: '🧪' },
  { name: 'Cirq', logo: '⚛️' },
  { name: 'Braket', logo: '⚡' },
  { name: 'PennyLane', logo: '🔬' },
  { name: 'QASM', logo: '💻' },
  { name: 'TensorFlow Quantum', logo: '🧠' }
]

export function FeaturesSection() {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-500 bg-opacity-10 border border-primary-500 border-opacity-20 mb-6">
            <span className="text-xs font-medium text-primary-500">
              ✨ 9 Core Features
            </span>
          </div>
          
          <h2 className="text-h2 text-text-primary mb-6 max-w-3xl mx-auto">
            Everything you need for the 
            <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              {' '}Quantum Era
            </span>
          </h2>
          
          <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
            From hosting to monetization, analytics to deployment - we've built the complete 
            infrastructure for the quantum economy.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className="api-card group">
                <div className="mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-bg-surface-1 flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                    <Icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                </div>
                
                <h3 className="text-h4 text-text-primary mb-3 group-hover:text-primary-500 transition-colors duration-200">
                  {feature.title}
                </h3>
                
                <p className="text-body text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Framework support */}
        <div className="text-center">
          <h3 className="text-h3 text-text-primary mb-8">
            Supporting all major quantum frameworks
          </h3>
          
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12">
            {frameworks.map((framework) => (
              <div 
                key={framework.name}
                className="flex flex-col items-center space-y-3 group"
              >
                <div className="w-16 h-16 bg-bg-surface-2 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-200">
                  {framework.logo}
                </div>
                <span className="text-sm font-medium text-text-secondary group-hover:text-primary-500 transition-colors duration-200">
                  {framework.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
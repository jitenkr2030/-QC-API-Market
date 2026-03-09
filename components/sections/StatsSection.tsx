'use client'

import { useEffect, useState } from 'react'
import { 
  CubeIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  BoltIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline'

const stats = [
  {
    icon: CubeIcon,
    value: 1247,
    label: 'Quantum APIs',
    description: 'Active quantum circuits and algorithms',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500',
    prefix: '',
    suffix: '+'
  },
  {
    icon: UserGroupIcon,
    value: 15893,
    label: 'Developers',
    description: 'Building quantum solutions',
    color: 'text-green-500',
    bgColor: 'bg-green-500',
    prefix: '',
    suffix: '+'
  },
  {
    icon: CurrencyDollarIcon,
    value: 247639,
    label: 'Revenue Generated',
    description: 'For quantum researchers and creators',
    color: 'text-purple-500',
    bgColor: 'bg-purple-500',
    prefix: '$',
    suffix: ''
  },
  {
    icon: ChartBarIcon,
    value: 2.3,
    label: 'API Calls Daily',
    description: 'Million quantum computations',
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500',
    prefix: '',
    suffix: 'M'
  },
  {
    icon: BoltIcon,
    value: 99.9,
    label: 'Uptime',
    description: 'Enterprise-grade reliability',
    color: 'text-cyan-500',
    bgColor: 'bg-cyan-500',
    prefix: '',
    suffix: '%'
  },
  {
    icon: GlobeAltIcon,
    value: 47,
    label: 'Countries',
    description: 'Global quantum developer community',
    color: 'text-red-500',
    bgColor: 'bg-red-500',
    prefix: '',
    suffix: '+'
  }
]

function AnimatedStat({ icon: Icon, value, label, description, color, bgColor, prefix, suffix }: typeof stats[0]) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      let currentValue = 0
      const increment = value / 50
      const interval = setInterval(() => {
        currentValue += increment
        if (currentValue >= value) {
          setDisplayValue(value)
          clearInterval(interval)
        } else {
          setDisplayValue(Math.floor(currentValue))
        }
      }, 20)
    }, 200)

    return () => clearTimeout(timer)
  }, [value])

  const formatValue = (val: number) => {
    if (val >= 1000000) {
      return `${(val / 1000000).toFixed(1)}M`
    }
    if (val >= 1000) {
      return `${(val / 1000).toFixed(1)}K`
    }
    return `${val}`
  }

  return (
    <div className="text-center group">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-bg-surface-2 mb-6 group-hover:scale-110 transition-transform duration-300">
        <Icon className={`w-8 h-8 ${color}`} />
      </div>
      
      <div className="space-y-2">
        <div className="flex items-baseline justify-center space-x-1">
          <span className={`text-h2 font-bold ${color}`}>
            {prefix}{formatValue(displayValue)}{suffix}
          </span>
        </div>
        
        <h3 className="text-h4 text-text-primary">
          {label}
        </h3>
        
        <p className="text-sm text-text-secondary max-w-xs mx-auto">
          {description}
        </p>
      </div>
    </div>
  )
}

const growthMetrics = [
  {
    title: 'Platform Growth',
    metrics: [
      { label: 'Monthly Active Users', value: '+23%', positive: true },
      { label: 'API Deployments', value: '+45%', positive: true },
      { label: 'Revenue Share', value: '+67%', positive: true },
    ]
  },
  {
    title: 'Quantum Ecosystem',
    metrics: [
      { label: 'Research Papers', value: '+89%', positive: true },
      { label: 'Enterprise Adoption', value: '+34%', positive: true },
      { label: 'Framework Support', value: '+12%', positive: true },
    ]
  },
  {
    title: 'Developer Experience',
    metrics: [
      { label: 'API Response Time', value: '-15%', positive: true },
      { label: 'Deployment Success', value: '99.7%', positive: true },
      { label: 'Developer Satisfaction', value: '4.8/5', positive: true },
    ]
  }
]

export function StatsSection() {
  return (
    <section className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary-500 bg-opacity-10 border border-primary-500 border-opacity-20 mb-6">
            <span className="text-xs font-medium text-primary-500">
              📊 Live Platform Metrics
            </span>
          </div>
          
          <h2 className="text-h2 text-text-primary mb-6 max-w-3xl mx-auto">
            The quantum economy is{' '}
            <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              scaling rapidly
            </span>
          </h2>
          
          <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
            Real-time metrics from our global quantum marketplace showing the explosive 
            growth of quantum computing adoption.
          </p>
        </div>

        {/* Main stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-20">
          {stats.map((stat) => (
            <AnimatedStat key={stat.label} {...stat} />
          ))}
        </div>

        {/* Growth metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {growthMetrics.map((category) => (
            <div key={category.title} className="metric-card">
              <h3 className="text-h4 text-text-primary mb-6">
                {category.title}
              </h3>
              
              <div className="space-y-4">
                {category.metrics.map((metric) => (
                  <div key={metric.label} className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">
                      {metric.label}
                    </span>
                    <span className={`text-sm font-medium ${
                      metric.positive ? 'text-quantum-speed' : 'text-red-400'
                    }`}>
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-quantum-speed bg-opacity-10 border border-quantum-speed border-opacity-20 mb-6">
            <span className="text-xs font-medium text-quantum-speed">
              🎯 Join the quantum revolution
            </span>
          </div>
          
          <h3 className="text-h3 text-text-primary mb-4">
            Ready to build the future of computing?
          </h3>
          
          <p className="text-body text-text-secondary mb-8 max-w-xl mx-auto">
            Start deploying quantum APIs, monetizing your research, or building 
            the next generation of quantum applications.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="btn-primary px-8 py-4">
              Start Building Today
            </button>
            <button className="btn-secondary px-8 py-4">
              Schedule Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
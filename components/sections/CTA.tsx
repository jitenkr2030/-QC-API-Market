'use client'

import { 
  RocketLaunchIcon,
  CubeIcon,
  UserGroupIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  ShieldCheckIcon,
  BuildingOfficeIcon
} from '@heroicons/react/24/outline'
import Link from 'next/link'

const actionCards = [
  {
    icon: RocketLaunchIcon,
    title: 'For Researchers',
    description: 'Publish your quantum research as APIs and generate revenue from your innovations.',
    features: ['Academic publishing', 'Revenue sharing', 'Citation tracking', 'Peer review'],
    cta: 'Start Publishing',
    ctaLink: '/researchers',
    color: 'text-purple-500',
    bgColor: 'bg-purple-500',
    gradient: 'from-purple-500/20 to-purple-600/20'
  },
  {
    icon: CubeIcon,
    title: 'For Developers',
    description: 'Integrate cutting-edge quantum algorithms into your applications with ease.',
    features: ['One-click deployment', 'SDK integration', 'Usage analytics', 'Auto-scaling'],
    cta: 'Explore APIs',
    ctaLink: '/marketplace',
    color: 'text-blue-500',
    bgColor: 'bg-blue-500',
    gradient: 'from-blue-500/20 to-blue-600/20'
  },
  {
    icon: BuildingOfficeIcon,
    title: 'For Enterprises',
    description: 'Deploy quantum solutions at scale with enterprise-grade security and support.',
    features: ['Custom deployment', 'SLA guarantees', 'Dedicated support', 'Compliance'],
    cta: 'Enterprise Plan',
    ctaLink: '/enterprise',
    color: 'text-green-500',
    bgColor: 'bg-green-500',
    gradient: 'from-green-500/20 to-green-600/20'
  }
]

const benefits = [
  {
    icon: CurrencyDollarIcon,
    title: 'Monetize Your Research',
    description: 'Turn quantum research into sustainable revenue streams with fair revenue sharing.'
  },
  {
    icon: ChartBarIcon,
    title: 'Real-time Analytics',
    description: 'Track usage, performance, and revenue with comprehensive analytics dashboards.'
  },
  {
    icon: ShieldCheckIcon,
    title: 'Enterprise Security',
    description: 'Bank-grade security with SOC 2 compliance and enterprise deployment options.'
  },
  {
    icon: UserGroupIcon,
    title: 'Global Community',
    description: 'Connect with researchers, developers, and enterprises worldwide.'
  }
]

export function CTA() {
  return (
    <section className="py-20 lg:py-32 bg-bg-surface-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA Header */}
        <div className="text-center mb-16">
          <h2 className="text-h2 text-text-primary mb-6 max-w-3xl mx-auto">
            Ready to join the{' '}
            <span className="bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
              quantum economy?
            </span>
          </h2>
          
          <p className="text-body-lg text-text-secondary max-w-2xl mx-auto mb-8">
            Whether you're a researcher, developer, or enterprise, Q-Market provides 
            everything you need to succeed in the quantum era.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link href="/marketplace" className="btn-primary text-lg px-8 py-4">
              Get Started Free
            </Link>
            <Link href="/enterprise" className="btn-secondary text-lg px-8 py-4">
              Contact Sales
            </Link>
          </div>
        </div>

        {/* Audience-specific cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {actionCards.map((card) => {
            const Icon = card.icon
            return (
              <div 
                key={card.title} 
                className={`relative p-8 rounded-2xl bg-gradient-to-br ${card.gradient} border border-border-default hover:border-primary-500 hover:shadow-card-hover transition-all duration-300 group`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-bg-surface-2/80 to-bg-surface-2/40 rounded-2xl backdrop-blur-sm" />
                
                <div className="relative z-10">
                  {/* Icon and title */}
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`w-12 h-12 rounded-xl ${card.bgColor} bg-opacity-20 flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                      <Icon className={`w-6 h-6 ${card.color}`} />
                    </div>
                    <h3 className="text-h3 text-text-primary group-hover:text-primary-500 transition-colors duration-200">
                      {card.title}
                    </h3>
                  </div>
                  
                  {/* Description */}
                  <p className="text-body text-text-secondary mb-6">
                    {card.description}
                  </p>
                  
                  {/* Features list */}
                  <ul className="space-y-2 mb-8">
                    {card.features.map((feature) => (
                      <li key={feature} className="flex items-center space-x-3">
                        <div className={`w-1.5 h-1.5 rounded-full ${card.bgColor}`} />
                        <span className="text-sm text-text-tertiary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {/* CTA button */}
                  <Link 
                    href={card.ctaLink}
                    className={`inline-flex items-center space-x-2 px-6 py-3 rounded-lg ${card.color} border border-current hover:bg-current hover:text-white transition-all duration-200`}
                  >
                    <span className="font-medium">{card.cta}</span>
                    <RocketLaunchIcon className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <div key={benefit.title} className="text-center group">
                <div className="w-12 h-12 bg-primary-500 bg-opacity-10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                  <Icon className="w-6 h-6 text-primary-500" />
                </div>
                <h4 className="text-h4 text-text-primary mb-2 group-hover:text-primary-500 transition-colors duration-200">
                  {benefit.title}
                </h4>
                <p className="text-sm text-text-secondary">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Final CTA */}
        <div className="text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-500 bg-opacity-10 border border-primary-500 border-opacity-20 mb-8">
            <span className="text-xs font-medium text-primary-500">
              🚀 Limited time: No setup fees for early adopters
            </span>
          </div>
          
          <h3 className="text-h3 text-text-primary mb-4">
            The quantum revolution starts now
          </h3>
          
          <p className="text-body text-text-secondary mb-8 max-w-2xl mx-auto">
            Join thousands of researchers, developers, and enterprises already building 
            the future with Q-Market. Start your quantum journey today.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href="/marketplace" className="btn-primary text-lg px-8 py-4">
              Start Building Free
            </Link>
            <Link href="/docs" className="btn-secondary text-lg px-8 py-4">
              Read Documentation
            </Link>
          </div>
          
          <p className="text-xs text-text-tertiary mt-6">
            Free tier includes 1,000 API calls monthly • No credit card required
          </p>
        </div>
      </div>
    </section>
  )
}
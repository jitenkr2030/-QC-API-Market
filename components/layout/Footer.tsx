import Link from 'next/link'
import { 
  CubeIcon,
  TwitterIcon,
  GithubIcon,
  LinkedinIcon,
  EnvelopeIcon,
  DocumentTextIcon,
  ShieldCheckIcon,
  UserGroupIcon,
  HeartIcon
} from '@/heroicons/react/24/outline'

const footerSections = [
  {
    title: 'Product',
    links: [
      { name: 'Marketplace', href: '/marketplace' },
      { name: 'Deploy', href: '/deploy' },
      { name: 'Analytics', href: '/analytics' },
      { name: 'Enterprise', href: '/enterprise' },
    ]
  },
  {
    title: 'Developers',
    links: [
      { name: 'Documentation', href: '/docs' },
      { name: 'API Reference', href: '/docs/api' },
      { name: 'SDKs & Tools', href: '/docs/sdk' },
      { name: 'Quantum Frameworks', href: '/docs/frameworks' },
    ]
  },
  {
    title: 'Resources',
    links: [
      { name: 'Blog', href: '/blog' },
      { name: 'Case Studies', href: '/case-studies' },
      { name: 'Research Papers', href: '/research' },
      { name: 'Community', href: '/community' },
    ]
  },
  {
    title: 'Company',
    links: [
      { name: 'About', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Press', href: '/press' },
      { name: 'Contact', href: '/contact' },
    ]
  },
  {
    title: 'Legal',
    links: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Security', href: '/security' },
      { name: 'Compliance', href: '/compliance' },
    ]
  }
]

const socialLinks = [
  { name: 'Twitter', href: 'https://twitter.com/qmarket', icon: TwitterIcon },
  { name: 'GitHub', href: 'https://github.com/qmarket', icon: GithubIcon },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/qmarket', icon: LinkedinIcon },
  { name: 'Email', href: 'mailto:hello@qmarket.com', icon: EnvelopeIcon },
]

export function Footer() {
  return (
    <footer className="bg-bg-surface-1 border-t border-border-subtle mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-8">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <CubeIcon className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-text-primary">Q-Market</span>
            </div>
            <p className="text-text-secondary text-sm mb-6 max-w-sm">
              The Universe of Quantum APIs. Discover, deploy, and monetize quantum computing resources 
              for the next generation of applications.
            </p>
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="w-8 h-8 bg-bg-surface-2 rounded-lg flex items-center justify-center text-text-secondary hover:text-primary-500 hover:bg-primary-500 hover:bg-opacity-10 transition-all duration-200"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon className="w-4 h-4" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Footer sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-text-primary mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary hover:text-primary-500 transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter signup */}
        <div className="border-t border-border-subtle pt-8 mb-8">
          <div className="max-w-md">
            <h3 className="text-sm font-semibold text-text-primary mb-2">
              Stay updated with quantum innovations
            </h3>
            <p className="text-sm text-text-secondary mb-4">
              Get the latest updates on quantum computing, new API releases, and exclusive developer resources.
            </p>
            <div className="flex space-x-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="input-primary flex-1"
              />
              <button className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-border-subtle pt-8 flex flex-col sm:flex-row justify-between items-center">
          <div className="flex items-center space-x-1 text-sm text-text-secondary mb-4 sm:mb-0">
            <span>&copy; 2024 Q-Market. Made with</span>
            <HeartIcon className="w-4 h-4 text-red-500" />
            <span>by MiniMax Agent</span>
          </div>
          
          <div className="flex items-center space-x-6 text-sm text-text-secondary">
            <div className="flex items-center space-x-2">
              <ShieldCheckIcon className="w-4 h-4" />
              <span>SOC 2 Compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <DocumentTextIcon className="w-4 h-4" />
              <span>GDPR Ready</span>
            </div>
            <div className="flex items-center space-x-2">
              <UserGroupIcon className="w-4 h-4" />
              <span>99.9% Uptime</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
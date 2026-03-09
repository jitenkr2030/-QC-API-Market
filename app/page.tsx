import { HeroSection } from '@/components/sections/HeroSection'
import { FeaturesSection } from '@/components/sections/FeaturesSection'
import { MarketplacePreview } from '@/components/sections/MarketplacePreview'
import { StatsSection } from '@/components/sections/StatsSection'
import { CTA } from '@/components/sections/CTA'
import ProvidersSection from '@/components/sections/ProvidersSection'

export default function HomePage() {
  return (
    <div className="relative">
      {/* Quantum background animation */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -inset-10 opacity-50">
          <div className="quantum-gradient absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl animate-quantum-pulse" />
          <div className="quantum-gradient absolute top-3/4 right-1/4 w-80 h-80 rounded-full blur-3xl animate-quantum-pulse delay-1000" />
          <div className="quantum-gradient absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full blur-3xl animate-quantum-pulse delay-2000" />
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10">
        <HeroSection />
        <FeaturesSection />
        <ProvidersSection />
        <MarketplacePreview />
        <StatsSection />
        <CTA />
      </div>
    </div>
  )
}
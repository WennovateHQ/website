'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

export default function HeroSection() {
  return (
    <section className="relative bg-gradient section-padding overflow-hidden">
      {/* Primary Background Image - Business Collaboration */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Business team brainstorming and collaboration"
          fill
          className="object-cover opacity-15"
          priority
        />
      </div>
      
      {/* Lightbulb Overlay Image */}
      <div className="absolute inset-0 z-1">
        <Image
          src="https://images.unsplash.com/photo-1606166187734-a4cb74c3474a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Innovation lightbulb representing creative ideas"
          fill
          className="object-cover opacity-10 mix-blend-overlay"
          priority
        />
      </div>
      <div className="container-custom relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <div className="text-sm text-creative-coral uppercase tracking-wide mb-6">
              Strategic Innovation Consulting
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-display text-white mb-8 leading-tight">
              Bringing Your Business 
              <span className="text-creative-coral block">Ideas to Life</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
              Transform innovative concepts into market-ready solutions through strategic consulting and proven methodologies.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/contact" className="btn-primary">
                Start Your Innovation Journey
              </Link>
              <Link href="/about" className="btn-secondary">
                Discover Our Approach
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

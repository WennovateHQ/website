'use client'

import Image from 'next/image'

export default function IndustriesHero() {
  return (
    <section className="relative bg-gradient section-padding overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Modern industries and business innovation"
          fill
          className="object-cover opacity-20"
          priority
        />
      </div>
      
      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-sm text-creative-coral uppercase tracking-wide mb-6">
            Industry Expertise
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display text-white mb-8 leading-tight">
            Specialized Innovation
            <span className="text-creative-coral block">Across Industries</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Deep sector knowledge combined with proven innovation methodologies to deliver transformative solutions tailored to your industry's unique challenges and opportunities.
          </p>
        </div>
      </div>
    </section>
  )
}

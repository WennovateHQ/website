'use client'

import Link from 'next/link'

export default function CareersHero() {
  return (
    <section className="relative bg-white section-padding overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
          alt="Team collaboration and innovation"
          className="w-full h-full object-cover opacity-5"
        />
      </div>
      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-sm text-gray-500 uppercase tracking-wide mb-6">
            Join Our Team
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display text-deep-navy mb-8 leading-tight">
            Shape the Future of 
            <span className="text-innovate-blue block">Innovation</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Be part of a dynamic team that transforms ideas into market-ready solutions and drives innovation across industries.
          </p>
        </div>
      </div>
    </section>
  )
}

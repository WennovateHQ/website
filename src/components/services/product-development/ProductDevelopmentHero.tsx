'use client'

export default function ProductDevelopmentHero() {
  return (
    <section className="relative bg-gradient section-padding overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
          alt="Product development and innovation"
          className="w-full h-full object-cover opacity-10"
        />
      </div>
      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-sm text-creative-coral uppercase tracking-wide mb-6">
            Product Development
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display text-white mb-8 leading-tight">
            From Concept to
            <span className="text-creative-coral block">Market Success</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            End-to-end product development support that transforms innovative ideas into market-ready solutions with proven commercial success.
          </p>
        </div>
      </div>
    </section>
  )
}

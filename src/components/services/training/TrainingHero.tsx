'use client'

export default function TrainingHero() {
  return (
    <section className="relative bg-gradient section-padding overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
          alt="Training and professional development"
          className="w-full h-full object-cover opacity-10"
        />
      </div>
      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-sm text-creative-coral uppercase tracking-wide mb-6">
            Training & Development
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-display text-white mb-8 leading-tight">
            Building Innovation
            <span className="text-creative-coral block">Capabilities</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Develop the skills and knowledge your team needs to drive innovation success through practical, hands-on programs tailored to industry-specific challenges across healthcare, education, agriculture, financial services, transport, and tourism sectors.
          </p>
        </div>
      </div>
    </section>
  )
}

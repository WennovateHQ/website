'use client'

import Link from 'next/link'
import { 
  RocketLaunchIcon,
  LightBulbIcon,
  CogIcon,
  ChartBarIcon,
  CheckCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

const services = [
  {
    title: 'Concept Development',
    description: 'Transform initial ideas into well-defined product concepts with clear value propositions and market positioning.',
    icon: LightBulbIcon,
    features: ['Idea Validation', 'Market Research', 'Concept Refinement', 'Value Proposition Design']
  },
  {
    title: 'MVP Creation',
    description: 'Build minimum viable products that validate core assumptions and enable rapid market testing.',
    icon: CogIcon,
    features: ['Feature Prioritization', 'Rapid Prototyping', 'User Testing', 'Iterative Development']
  },
  {
    title: 'Go-to-Market Strategy',
    description: 'Develop comprehensive launch strategies that maximize market penetration and commercial success.',
    icon: ChartBarIcon,
    features: ['Market Analysis', 'Positioning Strategy', 'Channel Planning', 'Pricing Strategy']
  },
  {
    title: 'Launch Support',
    description: 'Provide ongoing support through product launch and early market phases to ensure successful adoption.',
    icon: RocketLaunchIcon,
    features: ['Launch Planning', 'Marketing Support', 'Performance Monitoring', 'Optimization']
  }
]

const process = [
  {
    stage: 'Ideation',
    title: 'Concept Generation & Validation',
    description: 'Generate and validate product concepts through market research and stakeholder engagement.',
    deliverables: ['Concept Documentation', 'Market Analysis', 'Feasibility Assessment']
  },
  {
    stage: 'Design',
    title: 'Product Design & Planning',
    description: 'Develop detailed product specifications, user experience design, and development roadmap.',
    deliverables: ['Product Specifications', 'UX/UI Design', 'Development Roadmap']
  },
  {
    stage: 'Build',
    title: 'MVP Development & Testing',
    description: 'Build minimum viable product with core features and conduct comprehensive testing.',
    deliverables: ['Working MVP', 'Test Results', 'User Feedback']
  },
  {
    stage: 'Launch',
    title: 'Market Launch & Optimization',
    description: 'Execute go-to-market strategy and optimize based on real market performance.',
    deliverables: ['Launch Campaign', 'Performance Metrics', 'Optimization Plan']
  }
]

export default function ProductDevelopmentContent() {
  return (
    <>
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
              Product Development Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive approach takes products from initial concept through successful market launch, ensuring commercial viability at every stage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {services.map((service) => (
              <div key={service.title} className="card-elevated p-8 group">
                <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-innovate-blue transition-colors duration-300">
                  <service.icon className="w-8 h-8 text-innovate-blue group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-deep-navy mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <div className="space-y-2">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center text-sm text-gray-600">
                      <CheckCircleIcon className="w-4 h-4 text-innovate-blue mr-3 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
              Development Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A structured four-stage process that ensures systematic progress from concept to successful market launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {process.map((item, index) => (
              <div key={item.stage} className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 bg-innovate-blue text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-3">
                    {index + 1}
                  </div>
                  <div className="text-sm text-creative-coral uppercase tracking-wide mb-2">{item.stage}</div>
                  <h3 className="text-lg font-bold text-deep-navy">{item.title}</h3>
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{item.description}</p>
                <div>
                  <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">Key Deliverables</h4>
                  <div className="space-y-1">
                    {item.deliverables.map((deliverable) => (
                      <div key={deliverable} className="flex items-center text-xs text-gray-500">
                        <div className="w-1.5 h-1.5 bg-innovate-blue rounded-full mr-2"></div>
                        {deliverable}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <div className="bg-white rounded-2xl p-12 shadow-lg max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold text-deep-navy mb-4">Ready to Bring Your Product to Market?</h3>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Let's transform your innovative ideas into successful products that create value for users and drive business growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-primary">
                  Start Your Product Journey
                </Link>
                <Link href="/services" className="btn-secondary">
                  Explore All Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

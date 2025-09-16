'use client'

import Link from 'next/link'
import Image from 'next/image'
import { 
  LightBulbIcon, 
  CogIcon, 
  AcademicCapIcon, 
  RocketLaunchIcon,
  ArrowRightIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'

const services = [
  {
    title: 'Innovation Advisory',
    description: 'Strategic guidance to identify opportunities, develop innovation strategies, and navigate complex market challenges.',
    icon: LightBulbIcon,
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    features: [
      'Innovation Strategy Development',
      'Market Opportunity Assessment',
      'Technology Roadmapping',
      'Innovation Portfolio Management'
    ],
    href: '/services/innovation-advisory'
  },
  {
    title: 'Co-Creation',
    description: 'Collaborative approach to develop solutions with stakeholders, ensuring market fit and user adoption.',
    icon: CogIcon,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80',
    features: [
      'Stakeholder Engagement',
      'Design Thinking Workshops',
      'Prototype Development',
      'User Testing & Validation'
    ],
    href: '/services/co-creation'
  },
  {
    title: 'Training & Development',
    description: 'Build internal innovation capabilities through practical, hands-on programs in product innovation, R&D management, and corporate innovation.',
    icon: AcademicCapIcon,
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    features: [
      'Product Innovation & Management Training',
      'Business Innovation Workshops',
      'R&D Management Workshops',
      'Corporate Innovation Workshops'
    ],
    href: '/services/training'
  },
  {
    title: 'Product Development',
    description: 'End-to-end support from concept to market launch, ensuring successful product commercialization.',
    icon: RocketLaunchIcon,
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    features: [
      'Concept Development',
      'MVP Creation',
      'Go-to-Market Strategy',
      'Launch Support'
    ],
    href: '/services/product-development'
  }
]

export default function ServicesOverview() {
  return (
    <section className="bg-white section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
            Comprehensive Innovation Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our integrated approach combines strategic thinking, collaborative methodologies, and practical implementation to deliver measurable innovation outcomes. We tailor our services to industry-specific challenges across healthcare, education, agriculture, financial services, transport, and tourism sectors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <div key={service.title} className="card-elevated overflow-hidden group">
              <div className="relative h-48">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-innovate-blue transition-colors duration-300">
                    <service.icon className="w-6 h-6 text-innovate-blue group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-deep-navy mb-3">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  </div>
                </div>
                
                <div className="space-y-3 mb-6">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center space-x-3">
                      <CheckCircleIcon className="w-5 h-5 text-innovate-blue flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Link 
                  href={service.href}
                  className="inline-flex items-center text-innovate-blue hover:text-deep-navy font-semibold group-hover:translate-x-1 transition-all duration-300"
                >
                  Learn More About {service.title}
                  <ArrowRightIcon className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gray-50 rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold text-deep-navy mb-4">Ready to Start Your Innovation Journey?</h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Connect with our experts to discuss your specific challenges and explore how our services can help transform your business ideas into market success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">
              Schedule a Consultation
            </Link>
            <Link href="/about" className="btn-secondary">
              Learn About Our Approach
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'

import Link from 'next/link'
import { 
  LightBulbIcon, 
  CogIcon, 
  AcademicCapIcon, 
  RocketLaunchIcon,
  ArrowRightIcon 
} from '@heroicons/react/24/outline'

const services = [
  {
    title: 'Innovation Advisory',
    description: 'Strategic guidance to identify opportunities, develop innovation strategies, and navigate complex market challenges.',
    icon: LightBulbIcon,
    href: '/services/innovation-advisory'
  },
  {
    title: 'Co-Creation',
    description: 'Collaborative approach to develop solutions with stakeholders, ensuring market fit and user adoption.',
    icon: CogIcon,
    href: '/services/co-creation'
  },
  {
    title: 'Training & Development',
    description: 'Build internal innovation capabilities through customized training programs and workshops.',
    icon: AcademicCapIcon,
    href: '/services/training'
  },
  {
    title: 'Product Development',
    description: 'End-to-end support from concept to market launch, ensuring successful product commercialization.',
    icon: RocketLaunchIcon,
    href: '/services/product-development'
  }
]

export default function ServicesSection() {
  return (
    <section className="bg-gray-50 section-padding">
      <div className="container-custom">
        <div className="text-center mb-20">
          <div className="text-sm text-gray-500 uppercase tracking-wide mb-6">Our Core Services</div>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
            Strategic Innovation Services
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-12">
            We partner with forward-thinking organizations to transform ideas into market-ready solutions through proven methodologies and strategic expertise.
          </p>
          <div className="relative h-64 rounded-2xl overflow-hidden mb-8">
            <img 
              src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
              alt="Strategic business planning and innovation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-innovate-blue/80 to-deep-navy/80 flex items-center justify-center">
              <div className="text-white text-center">
                <h3 className="text-2xl font-bold mb-2">Proven Innovation Methodologies</h3>
                <p className="text-lg opacity-90">Transforming Ideas Into Market Success</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((service) => (
            <div key={service.title} className="card-elevated p-8 group hover:scale-105 transition-transform duration-300">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-innovate-blue transition-colors duration-300">
                  <service.icon className="w-6 h-6 text-innovate-blue group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-deep-navy mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                  <Link 
                    href={service.href}
                    className="inline-flex items-center text-innovate-blue hover:text-deep-navy font-medium text-sm group-hover:translate-x-1 transition-all duration-300"
                  >
                    Learn More
                    <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/services" className="btn-primary group">
            Explore All Services
            <ArrowRightIcon className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>
  )
}

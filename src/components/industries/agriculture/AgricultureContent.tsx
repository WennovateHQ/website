'use client'

import Link from 'next/link'
import Image from 'next/image'
import { 
  BeakerIcon,
  CpuChipIcon,
  ShieldCheckIcon,
  TruckIcon,
  GlobeAltIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

const services = [
  {
    title: 'Precision Agriculture',
    description: 'Implement data-driven farming techniques using IoT sensors, drones, and satellite imagery for optimal crop management.',
    icon: CpuChipIcon,
    features: ['IoT Crop Monitoring', 'Drone Analytics', 'Soil Analysis', 'Weather Integration']
  },
  {
    title: 'Smart Farming Solutions',
    description: 'Develop automated farming systems that optimize resource usage and increase operational efficiency.',
    icon: BeakerIcon,
    features: ['Automated Irrigation', 'Smart Greenhouses', 'Livestock Monitoring', 'Equipment Automation']
  },
  {
    title: 'Food Safety & Traceability',
    description: 'Ensure food safety and quality through blockchain-based traceability and quality management systems.',
    icon: ShieldCheckIcon,
    features: ['Blockchain Traceability', 'Quality Assurance', 'Compliance Management', 'Safety Protocols']
  },
  {
    title: 'Agricultural Supply Chain',
    description: 'Optimize agricultural supply chains from farm to table with digital solutions and logistics innovation.',
    icon: TruckIcon,
    features: ['Supply Chain Optimization', 'Cold Chain Management', 'Inventory Systems', 'Distribution Networks']
  }
]


export default function AgricultureContent() {
  return (
    <>
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
              Agricultural Innovation Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine agricultural domain knowledge with advanced technology to create sustainable solutions that increase productivity, reduce environmental impact, and ensure food security for the future.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20 items-start">
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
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
                        <div className="w-2 h-2 bg-innovate-blue rounded-full mr-3"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
                alt="Smart agriculture and precision farming technology"
                width={400}
                height={600}
                className="rounded-2xl shadow-lg object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 section-padding">
        <div className="container-custom">
          <div className="text-center">
            <div className="bg-white rounded-2xl p-12 shadow-lg max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold text-deep-navy mb-4">Ready to Transform Agriculture?</h3>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Let's discuss how our agricultural expertise can help you implement sustainable, technology-driven solutions for modern farming challenges.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-primary">
                  Start Your Agriculture Project
                </Link>
                <Link href="/services" className="btn-secondary">
                  Explore Our Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

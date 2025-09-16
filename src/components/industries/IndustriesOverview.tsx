'use client'

import Link from 'next/link'
import Image from 'next/image'
import { 
  BanknotesIcon,
  HeartIcon,
  BeakerIcon,
  GlobeAltIcon,
  AcademicCapIcon,
  TruckIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

const industries = [
  {
    title: 'Financial Services',
    description: 'Driving digital transformation and innovation in banking, insurance, and fintech through regulatory-compliant solutions.',
    icon: BanknotesIcon,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80',
    specialties: ['Digital Banking', 'RegTech Solutions', 'Payment Innovation', 'Risk Management'],
    href: '/industries/financial-services'
  },
  {
    title: 'Health & Wellness',
    description: 'Transforming healthcare delivery through innovative solutions that improve patient outcomes and operational efficiency.',
    icon: HeartIcon,
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2331&q=80',
    specialties: ['Digital Health', 'Medical Devices', 'Telemedicine', 'Health Analytics'],
    href: '/industries/health-wellness'
  },
  {
    title: 'Agriculture',
    description: 'Revolutionizing farming and food production with sustainable, technology-driven innovations for global food security.',
    icon: BeakerIcon,
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2329&q=80',
    specialties: ['Precision Agriculture', 'Smart Farming', 'Food Safety', 'Supply Chain'],
    href: '/industries/agriculture'
  },
  {
    title: 'Tourism',
    description: 'Enhancing travel experiences and destination management through innovative digital solutions and sustainable practices.',
    icon: GlobeAltIcon,
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2335&q=80',
    specialties: ['Digital Tourism', 'Sustainable Travel', 'Experience Design', 'Destination Marketing'],
    href: '/industries/tourism'
  },
  {
    title: 'Education',
    description: 'Transforming learning experiences through innovative educational technologies and pedagogical approaches.',
    icon: AcademicCapIcon,
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80',
    specialties: ['EdTech Solutions', 'Online Learning', 'Skills Development', 'Learning Analytics'],
    href: '/industries/education'
  },
  {
    title: 'Logistics',
    description: 'Optimizing supply chain operations through smart logistics solutions and automation technologies.',
    icon: TruckIcon,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80',
    specialties: ['Supply Chain Optimization', 'Last-Mile Delivery', 'Warehouse Automation', 'Fleet Management'],
    href: '/industries/logistics'
  }
]

export default function IndustriesOverview() {
  return (
    <section className="bg-white section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
            Industry-Focused Innovation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our deep understanding of industry dynamics, regulatory environments, and market trends enables us to deliver targeted innovation solutions that create lasting competitive advantages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {industries.map((industry) => (
            <div key={industry.title} className="card-elevated overflow-hidden group">
              <div className="relative h-48">
                <Image
                  src={industry.image}
                  alt={industry.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-innovate-blue transition-colors duration-300">
                    <industry.icon className="w-6 h-6 text-innovate-blue group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-deep-navy mb-3">{industry.title}</h3>
                    <p className="text-gray-600 leading-relaxed mb-4">{industry.description}</p>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">Key Specialties</h4>
                  <div className="flex flex-wrap gap-2">
                    {industry.specialties.map((specialty) => (
                      <span 
                        key={specialty}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
                
                <Link 
                  href={industry.href}
                  className="inline-flex items-center text-innovate-blue hover:text-deep-navy font-semibold group-hover:translate-x-1 transition-all duration-300"
                >
                  Explore {industry.title} Solutions
                  <ArrowRightIcon className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold text-deep-navy mb-4">Don't See Your Industry?</h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Our innovation methodologies are adaptable across sectors. We've successfully worked with clients in manufacturing, retail, energy, education, and many other industries.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">
              Discuss Your Industry
            </Link>
            <Link href="/services" className="btn-secondary">
              View Our Approach
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

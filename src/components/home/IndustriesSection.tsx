'use client'

import Link from 'next/link'
import { 
  BanknotesIcon,
  HeartIcon,
  TruckIcon,
  MapIcon,
  AcademicCapIcon,
  BuildingOfficeIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

const industries = [
  {
    title: 'Financial Services',
    description: 'Digital transformation and fintech innovation solutions',
    icon: BanknotesIcon,
    href: '/industries/financial-services',
    color: 'bg-blue-100 text-blue-600',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80'
  },
  {
    title: 'Health & Wellness',
    description: 'Healthcare technology and wellness product development',
    icon: HeartIcon,
    href: '/industries/health-wellness',
    color: 'bg-red-100 text-red-600',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80'
  },
  {
    title: 'Agriculture',
    description: 'AgTech solutions and sustainable farming innovations',
    icon: BuildingOfficeIcon,
    href: '/industries/agriculture',
    color: 'bg-green-100 text-green-600',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80'
  },
  {
    title: 'Tourism',
    description: 'Travel technology and hospitality innovation',
    icon: MapIcon,
    href: '/industries/tourism',
    color: 'bg-purple-100 text-purple-600',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80'
  },
  {
    title: 'Education',
    description: 'EdTech platforms and learning experience design',
    icon: AcademicCapIcon,
    href: '/industries/education',
    color: 'bg-yellow-100 text-yellow-600',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80'
  },
  {
    title: 'Logistics',
    description: 'Supply chain optimization and logistics technology',
    icon: TruckIcon,
    href: '/industries/logistics',
    color: 'bg-indigo-100 text-indigo-600',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80'
  }
]

export default function IndustriesSection() {
  return (
    <section className="bg-white section-padding">
      <div className="container-custom">
        <div className="text-center mb-20">
          <div className="text-sm text-gray-500 uppercase tracking-wide mb-6">Industry Expertise</div>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
            Specialized Innovation Across
            <span className="text-innovate-blue block">Key Industries</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Our deep industry knowledge combined with innovation expertise enables us to deliver 
            tailored solutions that address sector-specific challenges and opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {industries.map((industry) => (
            <Link 
              key={industry.title} 
              href={industry.href}
              className="group block"
            >
              <div className="card-elevated overflow-hidden h-full hover:scale-105 transition-all duration-300 group-hover:shadow-xl">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={industry.image}
                    alt={industry.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className={`absolute top-4 left-4 w-12 h-12 ${industry.color} rounded-xl flex items-center justify-center`}>
                    <industry.icon className="w-6 h-6" />
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-deep-navy mb-3 group-hover:text-innovate-blue transition-colors duration-300">
                    {industry.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {industry.description}
                  </p>
                  
                  <div className="flex items-center text-innovate-blue font-medium text-sm group-hover:translate-x-2 transition-transform duration-300">
                    Explore Solutions
                    <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link href="/industries" className="btn-secondary group">
            View All Industries
            <ArrowRightIcon className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>
  )
}

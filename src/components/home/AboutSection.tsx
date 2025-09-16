'use client'

import Link from 'next/link'
import { 
  CheckCircleIcon,
  ArrowRightIcon 
} from '@heroicons/react/24/outline'

const values = [
  'Client-Centric Approach',
  'Innovation Excellence',
  'Collaborative Partnership',
  'Measurable Impact',
  'Sustainable Growth',
  'Strategic Thinking'
]

export default function AboutSection() {
  return (
    <section className="bg-white section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
              alt="Professional team meeting and collaboration"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
          <div className="order-1 lg:order-2">
            <div className="text-sm text-gray-500 uppercase tracking-wide mb-6">About Wennovate</div>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
              Transforming Ideas Into 
              <span className="text-innovate-blue block">Market Success</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded with a vision to bridge the gap between innovative thinking and practical implementation, 
              Wennovate Consulting has been at the forefront of strategic innovation for over 15 years.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We specialize in helping organizations navigate complex challenges, identify breakthrough opportunities, 
              and develop sustainable competitive advantages through proven innovation methodologies.
            </p>
            <Link href="/about" className="btn-primary group">
              Learn More About Us
              <ArrowRightIcon className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
          
          {/*<div className="order-3 lg:order-3">
            <div className="card-elevated p-8">
              <h3 className="text-2xl font-semibold text-deep-navy mb-6">Our Core Values</h3>
              <div className="grid grid-cols-1 gap-4">
                {values.map((value) => (
                  <div key={value} className="flex items-center space-x-3">
                    <CheckCircleIcon className="w-5 h-5 text-innovate-blue flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{value}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-innovate-blue mb-2">15+</div>
                    <div className="text-sm text-gray-500 uppercase tracking-wide">Years of Excellence</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-innovate-blue mb-2">200+</div>
                    <div className="text-sm text-gray-500 uppercase tracking-wide">Projects Delivered</div>
                  </div>
                </div>
              </div>
            </div>
          </div>*/}
        </div>
      </div>
    </section>
  )
}

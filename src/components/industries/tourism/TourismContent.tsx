'use client'

import Link from 'next/link'
import Image from 'next/image'
import { 
  GlobeAltIcon,
  DevicePhoneMobileIcon,
  MapIcon,
  CameraIcon,
  UserGroupIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

const services = [
  {
    title: 'Digital Tourism Platforms',
    description: 'Create comprehensive digital platforms that connect travelers with authentic local experiences and services.',
    icon: DevicePhoneMobileIcon,
    features: ['Travel Apps', 'Booking Systems', 'Virtual Tours', 'AR/VR Experiences']
  },
  {
    title: 'Sustainable Travel Solutions',
    description: 'Develop eco-friendly tourism solutions that minimize environmental impact while maximizing local benefits.',
    icon: GlobeAltIcon,
    features: ['Carbon Tracking', 'Eco-certification', 'Local Community Integration', 'Green Transportation']
  },
  {
    title: 'Experience Design',
    description: 'Design immersive and personalized travel experiences that create lasting memories and emotional connections.',
    icon: CameraIcon,
    features: ['Personalization Engines', 'Cultural Experiences', 'Adventure Planning', 'Local Storytelling']
  },
  {
    title: 'Destination Marketing',
    description: 'Implement data-driven marketing strategies to attract visitors and promote sustainable tourism growth.',
    icon: MapIcon,
    features: ['Digital Marketing', 'Social Media Strategy', 'Influencer Partnerships', 'Analytics & Insights']
  }
]


export default function TourismContent() {
  return (
    <>
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
              Tourism Innovation Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine deep understanding of travel behavior with innovative technology to create sustainable tourism solutions that benefit travelers, communities, and destinations alike.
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
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
                alt="Sustainable tourism and travel experiences"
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
              <h3 className="text-3xl font-bold text-deep-navy mb-4">Ready to Transform Tourism?</h3>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Let's explore how our tourism expertise can help you create sustainable, innovative travel experiences that benefit all stakeholders.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-primary">
                  Start Your Tourism Project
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

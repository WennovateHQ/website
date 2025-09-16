'use client'

import Image from 'next/image'
import { 
  GlobeAltIcon,
  UserGroupIcon,
  LightBulbIcon,
  TrophyIcon
} from '@heroicons/react/24/outline'

const stats = [
  { label: 'Years of Excellence', value: '15+', icon: TrophyIcon },
  { label: 'Global Clients', value: '50+', icon: GlobeAltIcon },
  { label: 'Team Members', value: '25+', icon: UserGroupIcon },
  { label: 'Innovation Projects', value: '200+', icon: LightBulbIcon },
]

const principles = [
  {
    title: 'Innovation Excellence',
    description: 'We pursue breakthrough solutions that create lasting competitive advantages for our clients.'
  },
  {
    title: 'Client Partnership',
    description: 'We work as trusted partners, deeply understanding your business to deliver tailored solutions.'
  },
  {
    title: 'Collaborative Approach',
    description: 'We believe the best innovations emerge from diverse perspectives and collaborative thinking.'
  },
  {
    title: 'Measurable Impact',
    description: 'Every engagement is designed to deliver quantifiable results and sustainable business value.'
  }
]

export default function CompanyOverview() {
  return (
    <section className="bg-white section-padding">
      <div className="container-custom">
        {/* Mission & Vision */}
        <div className="max-w-6xl mx-auto mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
              Our Mission & Vision
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="card-elevated p-8">
                <h3 className="text-2xl font-semibold text-innovate-blue mb-4">Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To empower organizations with strategic innovation capabilities that transform visionary ideas into market-ready solutions, driving sustainable growth and competitive advantage.
                </p>
              </div>
              <div className="card-elevated p-8">
                <h3 className="text-2xl font-semibold text-innovate-blue mb-4">Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To be the world's most trusted innovation consulting partner, recognized for our ability to bridge the gap between breakthrough thinking and practical business success.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Innovation and strategic planning"
                width={600}
                height={400}
                className="rounded-2xl shadow-lg object-cover"
              />
            </div>
          </div>
        </div>

        {/* Statistics 
        <div className="bg-gray-50 rounded-2xl p-12 mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-deep-navy mb-4">Our Impact in Numbers</h3>
            <p className="text-lg text-gray-600">Delivering measurable results across industries and geographies</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="w-16 h-16 bg-innovate-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-deep-navy mb-2">{stat.value}</div>
                <div className="text-sm text-gray-500 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>*/}

        {/* Core Principles */}
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-deep-navy mb-4">Our Core Principles</h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              These fundamental beliefs guide every client engagement and shape our approach to innovation consulting.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
              {principles.map((principle, index) => (
                <div key={principle.title} className="card p-8 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-innovate-blue text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-deep-navy mb-3">{principle.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{principle.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Team working together on innovative solutions"
                width={400}
                height={500}
                className="rounded-2xl shadow-lg object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

const teamMembers = [
  {
    name: 'Tolulope',
    role: 'Consultant (Product Management)',
    //bio: 'Former McKinsey partner with 20+ years in strategic innovation. Led digital transformation initiatives for Fortune 500 companies.',
    image: '/images/team/tolu.jpg'
  },
  {
    name: 'Usama',
    role: 'Consultant (Information Technology)',
    //bio: 'Ex-BCG consultant specializing in disruptive innovation. PhD in Business Strategy from Stanford University.',
    image: '/images/team/usama.jpg'
  },
  {
    name: 'Funmibi',
    role: 'Consultant (Process Optimization)',
    //bio: 'Design thinking expert with background in human-centered innovation. Former IDEO design lead.',
    image: '/images/team/funmibi.jpg'
  }
]

export default function TeamSection() {
  return (
    <section className="bg-gray-50 section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
            Meet Our Consultants
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our diverse team of innovation experts brings together decades of experience from leading consulting firms, technology companies, and academic institutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {teamMembers.map((member) => (
            <div key={member.name} className="card-elevated p-6 text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-deep-navy mb-2">{member.name}</h3>
              <div className="text-innovate-blue font-medium mb-3">{member.role}</div>
              {/*<p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>*/}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-12 text-center">
          <h3 className="text-3xl font-bold text-deep-navy mb-4">Join Our Team</h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            We're always looking for passionate innovation professionals to join our growing team. 
            Explore opportunities to make a meaningful impact on businesses worldwide.
          </p>
          <Link href="/careers" className="btn-primary group">
            View Open Positions
            <ArrowRightIcon className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>
  )
}

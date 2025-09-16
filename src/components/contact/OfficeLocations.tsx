'use client'

import { 
  GlobeAltIcon,
  ClockIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline'

const offices = [
  {
    city: 'Kelowna',
    address: 'Kelowna, BC\nCanada',
    timezone: 'GMT-8 (PST)',
    teamSize: 'Innovation consultants',
    specialties: ['Healthcare', 'Education', 'Agriculture', 'Financial Services', 'Tourism', 'Logistics'],
    email: 'info@wennovateconsulting.ca'
  }
]

export default function OfficeLocations() {
  return (
    <section className="bg-gray-50 section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
            Our Location
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Based in Kelowna, BC, we serve clients across multiple industries with specialized innovation consulting expertise and proven methodologies.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {offices.map((office) => (
            <div key={office.city} className="card-elevated p-6 text-center">
              <div className="w-16 h-16 bg-innovate-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <GlobeAltIcon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-deep-navy mb-3">{office.city}</h3>
              
              <div className="text-gray-600 text-sm mb-4 whitespace-pre-line">
                {office.address}
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                  <ClockIcon className="w-4 h-4" />
                  <span>{office.timezone}</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                  <UserGroupIcon className="w-4 h-4" />
                  <span>{office.teamSize}</span>
                </div>
                {office.email && (
                  <div className="text-sm text-innovate-blue font-medium">
                    {office.email}
                  </div>
                )}
              </div>
              
              <div className="border-t border-gray-200 pt-4">
                <div className="text-xs text-gray-500 uppercase tracking-wide mb-2">Specialties</div>
                <div className="flex flex-wrap gap-1 justify-center">
                  {office.specialties.map((specialty) => (
                    <span 
                      key={specialty}
                      className="bg-primary-100 text-innovate-blue px-2 py-1 rounded text-xs font-medium"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-deep-navy mb-4">Ready to Get Started?</h3>
            <p className="text-gray-600 mb-6">
              Connect with our team to discuss your innovation challenges and explore how we can help transform your business ideas into market success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:info@wennovateconsulting.ca" className="btn-primary">
                Email Us
              </a>
              <a href="/contact" className="btn-secondary">
                Contact Form
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

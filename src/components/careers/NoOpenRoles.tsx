'use client'

import Link from 'next/link'
import { 
  EnvelopeIcon,
  BellIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

export default function NoOpenRoles() {
  return (
    <section className="bg-white section-padding">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <BellIcon className="w-12 h-12 text-gray-400" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-deep-navy mb-6">
              No Open Positions Currently
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              While we don't have any open roles at the moment, we're always interested in connecting with talented individuals who share our passion for innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="card-elevated p-8 text-center">
              <div className="w-16 h-16 bg-innovate-blue rounded-full flex items-center justify-center mx-auto mb-6">
                <EnvelopeIcon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-deep-navy mb-4">Submit Your Resume</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Send us your resume and we'll keep it on file for future opportunities that match your skills and interests.
              </p>
              <Link 
                href="/contact" 
                className="btn-primary inline-flex items-center"
              >
                Send Resume
                <ArrowRightIcon className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="card-elevated p-8 text-center">
              <div className="w-16 h-16 bg-deep-navy rounded-full flex items-center justify-center mx-auto mb-6">
                <BellIcon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-deep-navy mb-4">Stay Updated</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Follow us on LinkedIn to be the first to know when new positions become available at Wennovate.
              </p>
              <Link 
                href="https://linkedin.com/company/wennovate-consulting" 
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center"
              >
                Follow on LinkedIn
                <ArrowRightIcon className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-deep-navy mb-4">
              What We Look For
            </h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We seek passionate professionals who thrive in collaborative environments and are excited about driving innovation across industries.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="text-center">
                <div className="font-semibold text-deep-navy mb-1">Innovation Mindset</div>
                <div className="text-gray-500">Creative problem solving</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-deep-navy mb-1">Collaboration</div>
                <div className="text-gray-500">Team-first approach</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-deep-navy mb-1">Growth Oriented</div>
                <div className="text-gray-500">Continuous learning</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-deep-navy mb-1">Client Focus</div>
                <div className="text-gray-500">Results driven</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

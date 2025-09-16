'use client'

import Link from 'next/link'
import { 
  PhoneIcon,
  EnvelopeIcon,
  CalendarDaysIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

export default function CTASection() {
  return (
    <section className="relative section-padding overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
          alt="Business meeting and collaboration"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-innovate-blue/90 to-deep-navy/90"></div>
      </div>
      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
            Ready to Transform Your Innovation Journey?
          </h2>
          <p className="text-xl mb-10 font-bold text-gray-400 opacity-90">
            Schedule your free strategy session and discover how we can accelerate your innovation success.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link 
              href="/contact" 
              className="bg-white text-innovate-blue px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors duration-200 inline-flex items-center group"
            >
              Schedule Free Consultation
              <ArrowRightIcon className="ml-3 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            
            {/*<Link 
              href="tel:+1-250-555-0123" 
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-innovate-blue transition-all duration-200 inline-flex items-center group"
            >
              <PhoneIcon className="mr-3 h-5 w-5" />
              Call (250) 555-0123
            </Link>*/}
          </div>
        </div>
      </div>
    </section>
  )
}

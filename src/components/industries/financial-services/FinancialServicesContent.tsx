'use client'

import Link from 'next/link'
import { 
  ShieldCheckIcon,
  CreditCardIcon,
  ChartBarIcon,
  DevicePhoneMobileIcon,
  BanknotesIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

const services = [
  {
    title: 'Digital Banking Transformation',
    description: 'Modernize banking operations with digital-first solutions that enhance customer experience and operational efficiency.',
    icon: DevicePhoneMobileIcon,
    features: ['Mobile Banking Apps', 'Digital Onboarding', 'API Integration', 'Cloud Migration']
  },
  {
    title: 'RegTech Solutions',
    description: 'Navigate complex regulatory landscapes with innovative compliance and risk management technologies.',
    icon: ShieldCheckIcon,
    features: ['Automated Compliance', 'Risk Assessment', 'Regulatory Reporting', 'KYC/AML Solutions']
  },
  {
    title: 'Payment Innovation',
    description: 'Develop next-generation payment systems and fintech solutions for seamless transactions.',
    icon: CreditCardIcon,
    features: ['Digital Wallets', 'Blockchain Payments', 'Cross-border Solutions', 'Merchant Services']
  },
  {
    title: 'Financial Analytics',
    description: 'Leverage data analytics and AI to drive insights, improve decision-making, and enhance customer service.',
    icon: ChartBarIcon,
    features: ['Predictive Analytics', 'Credit Scoring', 'Fraud Detection', 'Customer Insights']
  }
]


export default function FinancialServicesContent() {
  return (
    <>
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
              Financial Services Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We understand the unique challenges of financial services - from regulatory compliance to digital transformation. Our solutions drive innovation while maintaining the highest standards of security and compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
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
        </div>
      </section>

      <section className="bg-gray-50 section-padding">
        <div className="container-custom">
          <div className="text-center">
            <div className="bg-white rounded-2xl p-12 shadow-lg max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold text-deep-navy mb-4">Ready to Transform Your Financial Services?</h3>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Let's discuss how our financial services expertise can help you navigate digital transformation, regulatory challenges, and market opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-primary">
                  Start Your Project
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

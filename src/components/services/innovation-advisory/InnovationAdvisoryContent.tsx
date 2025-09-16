'use client'

import Link from 'next/link'
import { 
  LightBulbIcon,
  ChartBarIcon,
  MapIcon,
  CogIcon,
  CheckCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

const offerings = [
  {
    title: 'Innovation Strategy Development',
    description: 'Create comprehensive innovation strategies aligned with your business goals and market opportunities.',
    icon: LightBulbIcon,
    features: ['Strategic Roadmapping', 'Innovation Framework Design', 'Resource Allocation Planning', 'Success Metrics Definition']
  },
  {
    title: 'Market Opportunity Assessment',
    description: 'Identify and evaluate emerging market opportunities through systematic analysis and research.',
    icon: ChartBarIcon,
    features: ['Market Research & Analysis', 'Competitive Intelligence', 'Trend Identification', 'Opportunity Prioritization']
  },
  {
    title: 'Technology Roadmapping',
    description: 'Develop clear technology roadmaps that guide innovation investments and development priorities.',
    icon: MapIcon,
    features: ['Technology Assessment', 'Development Timelines', 'Investment Planning', 'Risk Mitigation']
  },
  {
    title: 'Innovation Portfolio Management',
    description: 'Optimize your innovation portfolio to balance risk, resources, and potential returns.',
    icon: CogIcon,
    features: ['Portfolio Analysis', 'Resource Optimization', 'Performance Tracking', 'Strategic Alignment']
  }
]

const process = [
  {
    step: '01',
    title: 'Discovery & Assessment',
    description: 'Comprehensive analysis of your current innovation capabilities, market position, and strategic objectives.'
  },
  {
    step: '02',
    title: 'Strategy Development',
    description: 'Co-create tailored innovation strategies that align with your business goals and market opportunities.'
  },
  {
    step: '03',
    title: 'Implementation Planning',
    description: 'Develop detailed implementation roadmaps with clear milestones, resources, and success metrics.'
  },
  {
    step: '04',
    title: 'Execution Support',
    description: 'Ongoing guidance and support to ensure successful strategy execution and continuous improvement.'
  }
]

export default function InnovationAdvisoryContent() {
  return (
    <>
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
              Strategic Innovation Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our innovation advisory services provide the strategic guidance and expertise needed to navigate complex challenges and unlock sustainable growth opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {offerings.map((offering) => (
              <div key={offering.title} className="card-elevated p-8 group">
                <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-innovate-blue transition-colors duration-300">
                  <offering.icon className="w-8 h-8 text-innovate-blue group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-deep-navy mb-4">{offering.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{offering.description}</p>
                <div className="space-y-2">
                  {offering.features.map((feature) => (
                    <div key={feature} className="flex items-center text-sm text-gray-600">
                      <CheckCircleIcon className="w-4 h-4 text-innovate-blue mr-3 flex-shrink-0" />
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
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
              Our Advisory Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A structured approach that ensures comprehensive analysis, strategic alignment, and successful implementation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {process.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-innovate-blue text-white rounded-full flex items-center justify-center text-xl font-bold mb-6 mx-auto">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-deep-navy mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <div className="bg-white rounded-2xl p-12 shadow-lg max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold text-deep-navy mb-4">Ready to Transform Your Innovation Strategy?</h3>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Let's discuss how our strategic innovation advisory can help you identify opportunities, develop winning strategies, and achieve sustainable growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-primary">
                  Start Your Innovation Journey
                </Link>
                <Link href="/services" className="btn-secondary">
                  Explore All Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

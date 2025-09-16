'use client'

import Link from 'next/link'
import { 
  CogIcon,
  UserGroupIcon,
  LightBulbIcon,
  BeakerIcon,
  CheckCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

const offerings = [
  {
    title: 'Stakeholder Engagement',
    description: 'Facilitate meaningful collaboration between diverse stakeholders to harness collective intelligence.',
    icon: UserGroupIcon,
    features: ['Stakeholder Mapping', 'Engagement Strategy', 'Facilitation Workshops', 'Consensus Building']
  },
  {
    title: 'Design Thinking Workshops',
    description: 'Structured design thinking sessions that guide teams through human-centered problem solving.',
    icon: LightBulbIcon,
    features: ['Problem Definition', 'Ideation Sessions', 'Solution Design', 'Rapid Prototyping']
  },
  {
    title: 'Prototype Development',
    description: 'Create tangible prototypes that bring ideas to life and enable early testing and validation.',
    icon: BeakerIcon,
    features: ['Concept Prototyping', 'Digital Mockups', 'Physical Models', 'Interactive Demos']
  },
  {
    title: 'User Testing & Validation',
    description: 'Validate solutions through systematic user testing and feedback collection processes.',
    icon: CogIcon,
    features: ['User Research', 'Testing Protocols', 'Feedback Analysis', 'Iteration Planning']
  }
]

const methodology = [
  {
    phase: 'Discover',
    title: 'Understanding & Empathy',
    description: 'Deep dive into user needs, market context, and stakeholder perspectives to build comprehensive understanding.',
    activities: ['User Research', 'Stakeholder Interviews', 'Market Analysis', 'Problem Definition']
  },
  {
    phase: 'Define',
    title: 'Problem Framing',
    description: 'Synthesize insights to clearly define the challenge and establish design criteria for success.',
    activities: ['Insight Synthesis', 'Problem Statements', 'Success Criteria', 'Design Principles']
  },
  {
    phase: 'Ideate',
    title: 'Creative Solution Generation',
    description: 'Generate diverse solution concepts through collaborative ideation and creative thinking techniques.',
    activities: ['Brainstorming Sessions', 'Concept Development', 'Solution Mapping', 'Idea Prioritization']
  },
  {
    phase: 'Prototype',
    title: 'Rapid Solution Building',
    description: 'Build quick, testable prototypes that bring concepts to life for validation and refinement.',
    activities: ['Prototype Creation', 'Solution Testing', 'Stakeholder Feedback', 'Iterative Refinement']
  }
]

export default function CoCreationContent() {
  return (
    <>
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
              Co-Creation Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our collaborative approach brings together diverse perspectives to create innovative solutions that truly meet user needs and market demands.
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
              Design Thinking Methodology
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our structured approach ensures comprehensive exploration, creative solution development, and validated outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {methodology.map((item, index) => (
              <div key={item.phase} className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 bg-innovate-blue text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-3">
                    {index + 1}
                  </div>
                  <div className="text-sm text-creative-coral uppercase tracking-wide mb-2">{item.phase}</div>
                  <h3 className="text-lg font-bold text-deep-navy">{item.title}</h3>
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{item.description}</p>
                <div className="space-y-1">
                  {item.activities.map((activity) => (
                    <div key={activity} className="flex items-center text-xs text-gray-500">
                      <div className="w-1.5 h-1.5 bg-innovate-blue rounded-full mr-2"></div>
                      {activity}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <div className="bg-white rounded-2xl p-12 shadow-lg max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold text-deep-navy mb-4">Ready to Co-Create Your Next Innovation?</h3>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Let's collaborate to develop breakthrough solutions that truly resonate with your users and achieve market success.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-primary">
                  Start Co-Creating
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

'use client'

import Link from 'next/link'
import { 
  AcademicCapIcon,
  UserGroupIcon,
  LightBulbIcon,
  CogIcon,
  CheckCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline'

const programs = [
  {
    title: 'Product Innovation & Management Training',
    description: 'Master the principles of successful product innovation and management through comprehensive training in development methodologies and market validation strategies.',
    icon: CogIcon,
    features: ['Product Development Methodologies', 'Market Validation Strategies', 'Lifecycle Management', 'Industry-Specific Applications']
  },
  {
    title: 'Business Innovation Workshops',
    description: 'Transform your organization\'s approach to innovation through practical, hands-on workshops that develop creative problem-solving skills.',
    icon: LightBulbIcon,
    features: ['Innovation Design Skills', 'Creative Problem-Solving', 'Business Transformation', 'Practical Application']
  },
  {
    title: 'R&D Management Workshops',
    description: 'Learn to effectively manage research and development initiatives through specialized workshops covering best practices and frameworks.',
    icon: AcademicCapIcon,
    features: ['R&D Portfolio Management', 'Team Leadership', 'Project Execution', 'Cross-Unit Coordination']
  },
  {
    title: 'Corporate Innovation Workshops',
    description: 'Create and nurture a culture of innovation within your organization through workshops that develop innovation mindsets and processes.',
    icon: UserGroupIcon,
    features: ['Innovation Mindsets', 'Process Development', 'Framework Implementation', 'Organizational Change']
  }
]

const benefits = [
  {
    title: 'Develop Comprehensive Innovation Capabilities',
    description: 'Build end-to-end innovation skills across product development, R&D management, and strategic innovation leadership.',
    icon: LightBulbIcon,
    outcomes: ['Strategic Innovation Planning', 'Product Development Mastery', 'Innovation Process Design']
  },
  {
    title: 'Build Effective Innovation Management Skills',
    description: 'Master the art of managing innovation initiatives, teams, and portfolios for maximum impact and success.',
    icon: UserGroupIcon,
    outcomes: ['Team Leadership Excellence', 'Portfolio Management', 'Project Execution Skills']
  },
  {
    title: 'Create a Culture of Continuous Innovation',
    description: 'Establish sustainable innovation practices and mindsets that drive ongoing organizational transformation.',
    icon: CogIcon,
    outcomes: ['Innovation Mindset Development', 'Cultural Transformation', 'Sustainable Practices']
  },
  {
    title: 'Improve R&D Effectiveness',
    description: 'Enhance research and development outcomes through proven methodologies and best practice frameworks.',
    icon: AcademicCapIcon,
    outcomes: ['R&D Optimization', 'Research Excellence', 'Development Efficiency']
  },
  {
    title: 'Enhance Team Collaboration and Creativity',
    description: 'Foster collaborative innovation environments that unlock team creativity and drive breakthrough solutions.',
    icon: UserGroupIcon,
    outcomes: ['Enhanced Collaboration', 'Creative Problem-Solving', 'Team Innovation Capacity']
  }
]

export default function TrainingContent() {
  return (
    <>
      <section className="bg-white section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
              Build Innovation Leadership Capabilities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Develop the skills and knowledge your team needs to drive innovation success. Our comprehensive training and workshop services develop innovation leadership capabilities through practical, hands-on programs in product innovation, R&D management, and corporate innovation. We tailor our training approach to industry-specific challenges, helping teams across healthcare, education, agriculture, financial services, transport, and tourism sectors build the skills and knowledge needed to drive successful innovation initiatives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {programs.map((program) => (
              <div key={program.title} className="card-elevated p-8 group">
                <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-innovate-blue transition-colors duration-300">
                  <program.icon className="w-8 h-8 text-innovate-blue group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-deep-navy mb-4">{program.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{program.description}</p>
                <div className="space-y-2">
                  {program.features.map((feature) => (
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
              Key Benefits
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our training and workshop programs deliver measurable outcomes that transform your organization's innovation capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-12 h-12 bg-innovate-blue rounded-lg flex items-center justify-center mb-6">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-deep-navy mb-4">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{benefit.description}</p>
                
                <div>
                  <h4 className="font-semibold text-gray-700 mb-3">Key Outcomes</h4>
                  <div className="space-y-2">
                    {benefit.outcomes.map((outcome) => (
                      <div key={outcome} className="flex items-center text-sm text-gray-600">
                        <CheckCircleIcon className="w-4 h-4 text-innovate-blue mr-3 flex-shrink-0" />
                        {outcome}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <div className="bg-white rounded-2xl p-12 shadow-lg max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold text-deep-navy mb-4">Ready to Build Innovation Capabilities?</h3>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Let's design a training program that develops the innovation skills and mindset your organization needs to thrive.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-primary">
                  Design Your Program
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

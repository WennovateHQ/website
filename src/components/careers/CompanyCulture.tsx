'use client'

import { 
  LightBulbIcon,
  UsersIcon,
  TrophyIcon,
  HeartIcon,
  RocketLaunchIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline'

const values = [
  {
    title: 'Innovation First',
    description: 'We embrace creativity and encourage bold thinking to solve complex challenges.',
    icon: LightBulbIcon,
    color: 'bg-blue-100 text-blue-600'
  },
  {
    title: 'Collaborative Spirit',
    description: 'We believe the best solutions emerge from diverse perspectives working together.',
    icon: UsersIcon,
    color: 'bg-green-100 text-green-600'
  },
  {
    title: 'Excellence Driven',
    description: 'We strive for exceptional quality in everything we deliver to our clients.',
    icon: TrophyIcon,
    color: 'bg-yellow-100 text-yellow-600'
  },
  {
    title: 'People Centered',
    description: 'We prioritize the growth and well-being of our team members and clients.',
    icon: HeartIcon,
    color: 'bg-red-100 text-red-600'
  },
  {
    title: 'Growth Mindset',
    description: 'We continuously learn, adapt, and evolve to stay at the forefront of innovation.',
    icon: RocketLaunchIcon,
    color: 'bg-purple-100 text-purple-600'
  },
  {
    title: 'Global Impact',
    description: 'We aim to create solutions that make a positive difference worldwide.',
    icon: GlobeAltIcon,
    color: 'bg-indigo-100 text-indigo-600'
  }
]

const benefits = [
  'Competitive salary and performance bonuses',
  'Comprehensive health and dental coverage',
  'Professional development opportunities',
  'Flexible work arrangements',
  'Innovation time for personal projects',
  'Collaborative and supportive work environment'
]

export default function CompanyCulture() {
  return (
    <section className="bg-gray-50 section-padding">
      <div className="container-custom">
        <div className="text-center mb-20">
          <div className="text-sm text-gray-500 uppercase tracking-wide mb-6">Why Wennovate</div>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
            Our Culture & Values
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join a team that values innovation, collaboration, and making a meaningful impact in the world of business transformation.
          </p>
        </div>

        {/* Company Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {values.map((value) => (
            <div key={value.title} className="card-elevated p-8 text-center group hover:scale-105 transition-transform duration-300">
              <div className={`w-16 h-16 ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <value.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-deep-navy mb-4">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Benefits & Perks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-3xl font-bold font-display text-deep-navy mb-8">
              Benefits & Perks
            </h3>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-innovate-blue rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-gray-700 leading-relaxed">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
              alt="Modern office workspace"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

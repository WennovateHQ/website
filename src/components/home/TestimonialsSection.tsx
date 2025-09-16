'use client'

import { StarIcon } from '@heroicons/react/24/solid'

const testimonials = [
  {
    content: "Wennovate transformed our approach to innovation. Their strategic guidance helped us identify breakthrough opportunities we never would have discovered on our own.",
    author: "Sarah Chen",
    role: "VP of Innovation",
    company: "TechForward Solutions",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
  },
  {
    content: "The co-creation workshops were game-changing. We developed three market-ready products in just six months with their methodology.",
    author: "Michael Rodriguez",
    role: "Chief Product Officer",
    company: "HealthTech Innovations",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
  },
  {
    content: "Their training programs built our internal innovation capabilities. Our team now thinks strategically about every challenge we face.",
    author: "Jennifer Park",
    role: "Director of R&D",
    company: "AgriSmart Technologies",
    rating: 5,
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=761&q=80"
  }
]

export default function TestimonialsSection() {
  return (
    <section className="bg-gradient-to-br from-gray-50 to-white section-padding">
      <div className="container-custom">
        <div className="text-center mb-20">
          <div className="text-sm text-gray-500 uppercase tracking-wide mb-6">Client Success Stories</div>
          <h2 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
            Trusted by Innovation Leaders
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how we've helped organizations across industries transform their innovation capabilities and achieve measurable results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card-elevated p-8 h-full flex flex-col">
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
                ))}
              </div>
              
              <blockquote className="text-gray-700 leading-relaxed mb-6 flex-grow">
                "{testimonial.content}"
              </blockquote>
              
              <div className="border-t border-gray-200 pt-4 flex items-center space-x-4">
                <img 
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-deep-navy">{testimonial.author}</div>
                  <div className="text-sm text-gray-500">{testimonial.role}</div>
                  <div className="text-sm text-innovate-blue font-medium">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-8 text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-innovate-blue rounded-full"></div>
              <span>98% Client Satisfaction Rate</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-innovate-blue rounded-full"></div>
              <span>200+ Successful Projects</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-innovate-blue rounded-full"></div>
              <span>15+ Years of Excellence</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

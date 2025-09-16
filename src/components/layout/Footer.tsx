import Link from 'next/link'
import Image from 'next/image'

const navigation = {
  services: [
    { name: 'Innovation Advisory', href: '/services/innovation-advisory' },
    { name: 'Co-Creation', href: '/services/co-creation' },
    { name: 'Training & Development', href: '/services/training' },
    { name: 'Product Development', href: '/services/product-development' },
  ],
  industries: [
    { name: 'Financial Services', href: '/industries/financial-services' },
    { name: 'Health & Wellness', href: '/industries/health-wellness' },
    { name: 'Agriculture', href: '/industries/agriculture' },
    { name: 'Tourism', href: '/industries/tourism' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Team', href: '/about#team' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact', href: '/contact' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-deep-navy" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container-custom py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <img
                src="/images/logo_footer_no_text.png"
                alt="Wennovate Consulting"
                width={80}
                height={60}
                className="mr-3"
              />
              <div className="text-2xl font-bold text-white">
                Wennovate
                <p className="text-lg text-gray-300 mt-0.5">Consulting</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Bringing your business ideas to life through strategic innovation consulting and proven methodologies.
            </p>
            <div className="space-y-2">
              <p className="text-gray-300 text-sm">
                <strong>Kelowna Office:</strong><br />
                Kelowna, BC<br />
                Canada
              </p>
              <p className="text-gray-300 text-sm">
                <strong>Email:</strong> info@wennovateconsulting.ca
              </p>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-300 hover:text-creative-coral transition-colors duration-200 text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Industries
            </h3>
            <ul className="space-y-3">
              {navigation.industries.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-300 hover:text-creative-coral transition-colors duration-200 text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-gray-300 hover:text-creative-coral transition-colors duration-200 text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 mb-4 md:mb-0">
              {navigation.legal.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-400 hover:text-creative-coral transition-colors duration-200 text-sm"
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Wennovate Consulting. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

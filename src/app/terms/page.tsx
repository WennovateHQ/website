import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata = {
  title: 'Terms of Service - Wennovate Consulting',
  description: 'Terms of Service for Wennovate Consulting - Legal terms and conditions for our innovation consulting services in Canada.',
}

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="bg-white">
        <div className="container-custom section-padding">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
              Terms of Service
            </h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-8">
                <strong>Effective Date:</strong> January 1, 2024<br />
                <strong>Last Updated:</strong> January 1, 2024
              </p>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">1. Agreement to Terms</h2>
                <p className="text-gray-700 mb-4">
                  These Terms of Service ("Terms") constitute a legally binding agreement between you ("Client," "you," or "your") 
                  and Wennovate Consulting, a Canadian consulting firm ("Company," "we," "our," or "us"). By engaging our services 
                  or accessing our website, you agree to be bound by these Terms and our Privacy Policy.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">2. Services Description</h2>
                <p className="text-gray-700 mb-4">
                  Wennovate Consulting provides strategic innovation consulting services including but not limited to:
                </p>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>Innovation Advisory and Strategic Planning</li>
                  <li>Co-Creation and Collaborative Innovation</li>
                  <li>Training and Development Programs</li>
                  <li>Product Development Consulting</li>
                  <li>Industry-specific innovation solutions</li>
                </ul>
                <p className="text-gray-700 mb-4">
                  Specific services, deliverables, timelines, and fees will be detailed in separate Service Agreements or Statements of Work.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">3. Professional Standards</h2>
                <p className="text-gray-700 mb-4">
                  Our consulting services are provided in accordance with:
                </p>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>Canadian professional consulting standards</li>
                  <li>Industry best practices and methodologies</li>
                  <li>Applicable provincial and federal regulations</li>
                  <li>Professional ethics and confidentiality requirements</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">4. Client Responsibilities</h2>
                <p className="text-gray-700 mb-4">As our client, you agree to:</p>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>Provide accurate and complete information necessary for service delivery</li>
                  <li>Respond promptly to requests for information or feedback</li>
                  <li>Make timely payments according to agreed terms</li>
                  <li>Respect intellectual property rights and confidentiality obligations</li>
                  <li>Comply with all applicable Canadian laws and regulations</li>
                  <li>Provide necessary access to personnel, systems, and information</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">5. Payment Terms</h2>
                <p className="text-gray-700 mb-4">
                  Payment terms will be specified in individual Service Agreements. General terms include:
                </p>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>All fees are quoted in Canadian Dollars (CAD) unless otherwise specified</li>
                  <li>GST/HST will be added as applicable under Canadian tax law</li>
                  <li>Payment is due within 30 days of invoice date unless otherwise agreed</li>
                  <li>Late payments may incur interest charges at 1.5% per month</li>
                  <li>Expenses will be billed at cost with appropriate documentation</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">6. Intellectual Property</h2>
                <h3 className="text-xl font-semibold text-deep-navy mb-3">Pre-Existing IP</h3>
                <p className="text-gray-700 mb-4">
                  Each party retains ownership of their pre-existing intellectual property, methodologies, and know-how.
                </p>
                
                <h3 className="text-xl font-semibold text-deep-navy mb-3">Work Product</h3>
                <p className="text-gray-700 mb-4">
                  Unless otherwise specified in a Service Agreement:
                </p>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>Client-specific deliverables and recommendations become Client property</li>
                  <li>General methodologies and frameworks remain Wennovate property</li>
                  <li>Joint developments will be addressed in specific agreements</li>
                  <li>We retain the right to use anonymized case studies for marketing purposes</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">7. Confidentiality</h2>
                <p className="text-gray-700 mb-4">
                  We maintain strict confidentiality regarding all client information and business matters. This includes:
                </p>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>Proprietary business information and trade secrets</li>
                  <li>Strategic plans and competitive information</li>
                  <li>Financial data and performance metrics</li>
                  <li>Personnel and organizational information</li>
                </ul>
                <p className="text-gray-700 mb-4">
                  Confidentiality obligations survive termination of our engagement and comply with Canadian privacy legislation.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">8. Limitation of Liability</h2>
                <p className="text-gray-700 mb-4">
                  To the maximum extent permitted by Canadian law:
                </p>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>Our total liability shall not exceed the fees paid for the specific engagement</li>
                  <li>We are not liable for indirect, consequential, or punitive damages</li>
                  <li>We do not guarantee specific business outcomes or results</li>
                  <li>Our recommendations are based on information provided and market conditions at the time</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">9. Professional Insurance</h2>
                <p className="text-gray-700 mb-4">
                  Wennovate Consulting maintains professional liability insurance appropriate for consulting services 
                  in Canada, including errors and omissions coverage as required by industry standards.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">10. Termination</h2>
                <p className="text-gray-700 mb-4">
                  Either party may terminate an engagement with written notice as specified in the Service Agreement. 
                  Upon termination:
                </p>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>Client remains responsible for fees incurred up to termination date</li>
                  <li>We will deliver completed work products</li>
                  <li>Confidentiality obligations continue</li>
                  <li>Both parties will return confidential materials</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">11. Dispute Resolution</h2>
                <p className="text-gray-700 mb-4">
                  Any disputes arising from our engagement will be resolved through:
                </p>
                <ol className="list-decimal pl-6 text-gray-700 mb-4">
                  <li>Good faith negotiation between the parties</li>
                  <li>Mediation through a qualified Canadian mediator</li>
                  <li>Binding arbitration under Canadian arbitration rules</li>
                  <li>Litigation in the courts of the province where services were provided</li>
                </ol>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">12. Governing Law</h2>
                <p className="text-gray-700 mb-4">
                  These Terms are governed by the laws of Canada and the province in which services are primarily delivered. 
                  Any legal proceedings will be conducted in Canadian courts with appropriate jurisdiction.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">13. Force Majeure</h2>
                <p className="text-gray-700 mb-4">
                  Neither party will be liable for delays or failures due to circumstances beyond reasonable control, 
                  including natural disasters, government actions, pandemics, or other force majeure events as 
                  recognized under Canadian law.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">14. Modifications</h2>
                <p className="text-gray-700 mb-4">
                  These Terms may be updated periodically. Material changes will be communicated to active clients. 
                  Continued engagement after notification constitutes acceptance of modified terms.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">15. Contact Information</h2>
                <p className="text-gray-700 mb-4">
                  For questions regarding these Terms of Service, please contact:
                </p>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-2"><strong>Wennovate Consulting</strong></p>
                  <p className="text-gray-700 mb-2">Legal Department</p>
                  <p className="text-gray-700 mb-2">Email: info@wennovateconsulting.ca</p>
                  {/* <p className="text-gray-700 mb-2">Phone: +1 (XXX) XXX-XXXX</p> */}
                  {/* <p className="text-gray-700">Address: [Your Business Address], Canada</p> */}
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">16. Severability</h2>
                <p className="text-gray-700 mb-4">
                  If any provision of these Terms is found to be unenforceable under Canadian law, 
                  the remaining provisions will continue in full force and effect.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

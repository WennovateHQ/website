import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata = {
  title: 'Privacy Policy - Wennovate Consulting',
  description: 'Privacy Policy for Wennovate Consulting - How we collect, use, and protect your personal information in accordance with Canadian privacy laws.',
}

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="bg-white">
        <div className="container-custom section-padding">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold font-display text-deep-navy mb-8">
              Privacy Policy
            </h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-8">
                <strong>Effective Date:</strong> January 1, 2024<br />
                <strong>Last Updated:</strong> January 1, 2024
              </p>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">1. Introduction</h2>
                <p className="text-gray-700 mb-4">
                  Wennovate Consulting ("we," "our," or "us") is committed to protecting your privacy and personal information. 
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit 
                  our website or engage our consulting services, in compliance with Canadian privacy legislation including 
                  the Personal Information Protection and Electronic Documents Act (PIPEDA) and applicable provincial privacy laws.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">2. Information We Collect</h2>
                <h3 className="text-xl font-semibold text-deep-navy mb-3">Personal Information</h3>
                <p className="text-gray-700 mb-4">We may collect the following types of personal information:</p>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>Contact information (name, email address, phone number, mailing address)</li>
                  <li>Professional information (company name, job title, industry)</li>
                  <li>Project-related information and business requirements</li>
                  <li>Communication records and correspondence</li>
                  <li>Payment and billing information</li>
                </ul>

                <h3 className="text-xl font-semibold text-deep-navy mb-3">Technical Information</h3>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>IP address and browser information</li>
                  <li>Website usage data and analytics</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">3. How We Use Your Information</h2>
                <p className="text-gray-700 mb-4">We use your personal information for the following purposes:</p>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>Providing innovation consulting services and project delivery</li>
                  <li>Communicating about our services and responding to inquiries</li>
                  <li>Processing payments and managing client relationships</li>
                  <li>Improving our website and services</li>
                  <li>Complying with legal and regulatory requirements</li>
                  <li>Marketing our services (with your consent where required)</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">4. Information Sharing and Disclosure</h2>
                <p className="text-gray-700 mb-4">
                  We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:
                </p>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>With trusted service providers who assist in our business operations</li>
                  <li>When required by Canadian law or legal process</li>
                  <li>To protect our rights, property, or safety, or that of others</li>
                  <li>With your explicit consent</li>
                  <li>In connection with a business transfer or merger</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">5. Data Security</h2>
                <p className="text-gray-700 mb-4">
                  We implement appropriate technical and organizational security measures to protect your personal information 
                  against unauthorized access, alteration, disclosure, or destruction. These measures include:
                </p>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>Encryption of sensitive data in transit and at rest</li>
                  <li>Regular security assessments and updates</li>
                  <li>Access controls and employee training</li>
                  <li>Secure data storage and backup procedures</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">6. Your Rights Under Canadian Privacy Law</h2>
                <p className="text-gray-700 mb-4">Under Canadian privacy legislation, you have the right to:</p>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>Access your personal information we hold</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Withdraw consent for certain uses of your information</li>
                  <li>Request deletion of your personal information (subject to legal requirements)</li>
                  <li>File a complaint with the Privacy Commissioner of Canada</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">7. Data Retention</h2>
                <p className="text-gray-700 mb-4">
                  We retain your personal information only as long as necessary to fulfill the purposes for which it was collected, 
                  comply with legal obligations, resolve disputes, and enforce our agreements. Consulting project records are 
                  typically retained for seven (7) years in accordance with Canadian business record-keeping requirements.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">8. Cookies and Tracking</h2>
                <p className="text-gray-700 mb-4">
                  Our website uses cookies and similar technologies to enhance your browsing experience and analyze website traffic. 
                  You can control cookie settings through your browser preferences. Essential cookies required for website 
                  functionality cannot be disabled.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">9. International Data Transfers</h2>
                <p className="text-gray-700 mb-4">
                  Your personal information is primarily stored and processed in Canada. If we transfer information outside Canada, 
                  we ensure appropriate safeguards are in place to protect your information in accordance with Canadian privacy standards.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">10. Changes to This Privacy Policy</h2>
                <p className="text-gray-700 mb-4">
                  We may update this Privacy Policy periodically to reflect changes in our practices or applicable laws. 
                  We will notify you of material changes by posting the updated policy on our website with a new effective date.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">11. Contact Information</h2>
                <p className="text-gray-700 mb-4">
                  If you have questions about this Privacy Policy or wish to exercise your privacy rights, please contact us:
                </p>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-2"><strong>Wennovate Consulting</strong></p>
                  <p className="text-gray-700 mb-2">Privacy Officer</p>
                  <p className="text-gray-700 mb-2">Email: privacy@wennovate.ca</p>
                  <p className="text-gray-700 mb-2">Phone: +1 (XXX) XXX-XXXX</p>
                  <p className="text-gray-700">Address: [Your Business Address], Canada</p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-deep-navy mb-4">12. Complaints</h2>
                <p className="text-gray-700 mb-4">
                  If you believe we have not complied with Canadian privacy laws, you may file a complaint with:
                </p>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-2"><strong>Office of the Privacy Commissioner of Canada</strong></p>
                  <p className="text-gray-700 mb-2">Website: www.priv.gc.ca</p>
                  <p className="text-gray-700 mb-2">Phone: 1-800-282-1376</p>
                  <p className="text-gray-700">Email: info@priv.gc.ca</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

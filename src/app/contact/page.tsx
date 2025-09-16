import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ContactHero from '@/components/contact/ContactHero'
import ContactForm from '@/components/contact/ContactForm'
import OfficeLocations from '@/components/contact/OfficeLocations'

export const metadata = {
  title: 'Contact Us - Wennovate Consulting',
  description: 'Get in touch with Wennovate Consulting to discuss your innovation challenges and explore how we can help transform your business ideas into market success.',
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <ContactHero />
        <ContactForm />
        <OfficeLocations />
      </main>
      <Footer />
    </>
  )
}

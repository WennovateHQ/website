import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HealthWellnessHero from '@/components/industries/health-wellness/HealthWellnessHero'
import HealthWellnessContent from '@/components/industries/health-wellness/HealthWellnessContent'

export const metadata = {
  title: 'Health & Wellness Innovation - Wennovate Consulting',
  description: 'Specialized innovation consulting for healthcare including digital health, medical devices, telemedicine, and health analytics solutions.',
}

export default function HealthWellnessPage() {
  return (
    <>
      <Header />
      <main>
        <HealthWellnessHero />
        <HealthWellnessContent />
      </main>
      <Footer />
    </>
  )
}

import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import TrainingHero from '@/components/services/training/TrainingHero'
import TrainingContent from '@/components/services/training/TrainingContent'

export const metadata = {
  title: 'Training & Development - Wennovate Consulting',
  description: 'Build internal innovation capabilities through customized training programs, workshops, and innovation leadership development.',
}

export default function TrainingPage() {
  return (
    <>
      <Header />
      <main>
        <TrainingHero />
        <TrainingContent />
      </main>
      <Footer />
    </>
  )
}

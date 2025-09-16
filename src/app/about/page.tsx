import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import AboutHero from '@/components/about/AboutHero'
import CompanyOverview from '@/components/about/CompanyOverview'
import TeamSection from '@/components/about/TeamSection'

export const metadata = {
  title: 'About Us - Wennovate Consulting',
  description: 'Learn about Wennovate Consulting\'s mission, values, and team of innovation experts dedicated to transforming business ideas into market success.',
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <CompanyOverview />
        <TeamSection />
      </main>
      <Footer />
    </>
  )
}

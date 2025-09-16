import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CareersHero from '@/components/careers/CareersHero'
import CompanyCulture from '@/components/careers/CompanyCulture'
import NoOpenRoles from '@/components/careers/NoOpenRoles'

export default function Careers() {
  return (
    <>
      <Header />
      <main>
        <CareersHero />
        <CompanyCulture />
        <NoOpenRoles />
      </main>
      <Footer />
    </>
  )
}

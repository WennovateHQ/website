import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FinancialServicesHero from '@/components/industries/financial-services/FinancialServicesHero'
import FinancialServicesContent from '@/components/industries/financial-services/FinancialServicesContent'

export const metadata = {
  title: 'Financial Services Innovation - Wennovate Consulting',
  description: 'Specialized innovation consulting for financial services including digital banking, RegTech, payment innovation, and risk management solutions.',
}

export default function FinancialServicesPage() {
  return (
    <>
      <Header />
      <main>
        <FinancialServicesHero />
        <FinancialServicesContent />
      </main>
      <Footer />
    </>
  )
}

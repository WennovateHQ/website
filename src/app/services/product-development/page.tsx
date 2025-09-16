import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ProductDevelopmentHero from '@/components/services/product-development/ProductDevelopmentHero'
import ProductDevelopmentContent from '@/components/services/product-development/ProductDevelopmentContent'

export const metadata = {
  title: 'Product Development - Wennovate Consulting',
  description: 'End-to-end product development support from concept to market launch, ensuring successful product commercialization.',
}

export default function ProductDevelopmentPage() {
  return (
    <>
      <Header />
      <main>
        <ProductDevelopmentHero />
        <ProductDevelopmentContent />
      </main>
      <Footer />
    </>
  )
}

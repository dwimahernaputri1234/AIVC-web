import Hero from '../components/Hero'
import MenuSection from '../components/MenuSection'
import PromoBanner from '../components/PromoBanner'
import HowToOrder from '../components/HowToOrder'
import TestimonialSection from '../components/TestimonialSection'
import CtaSection from '../components/CtaSection'

export default function Home() {
  return (
    <>
      <section id="best-sellers"><Hero /></section>
      <section id="paket-hemat"><PromoBanner /></section>
      <section id="menu"><MenuSection /></section>
      <HowToOrder />
      <section id="tentang"><TestimonialSection /></section>
      <CtaSection />
    </>
  )
}

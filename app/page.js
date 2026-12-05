import dynamic from 'next/dynamic'
import StructuredData from '@/components/StructuredData/StructuredData'
import Hero from '@/components/Hero/Hero'
import HowItWorks from '@/components/HowItWorks/HowItWorks'
import Features from '@/components/Features/Features'
import EarlyBird from '@/components/EarlyBird/EarlyBird'
import CTAFinal from '@/components/CTAFinal/CTAFinal'
import Marquee from '@/components/Marquee/Marquee'
import HomeGuides from '@/components/HomeGuides/HomeGuides'
import HomePricing from '@/components/HomePricing/HomePricing'
import HomeFAQ from '@/components/HomeFAQ/HomeFAQ'
import MotionProvider from '@/components/Motion/MotionProvider'

const Stats = dynamic(() => import('@/components/Stats/Stats'))

export const metadata = {
  title: { absolute: "App pour faire maigrir son chien : ration, exercice et suivi | Canymo" },
  description:
    "Canymo calcule la ration de ton chien, adapte ses sorties à sa race et à la météo, et suit son poids semaine après semaine. Gratuit pour commencer.",
  alternates: { canonical: '/' },
}

const homeBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Canymo', item: 'https://www.canymo.com' }],
}

export default function Home() {
  return (
    <MotionProvider>
      <StructuredData data={homeBreadcrumb} />
      <Hero />
      <Stats />
      <Marquee />
      <HowItWorks />
      <Features />
      <EarlyBird />
      <HomeGuides />
      <HomePricing />
      <HomeFAQ />
      <CTAFinal />
    </MotionProvider>
  )
}


import HeroSection from '../components/sections/HeroSection'
import AboutUs from '../components/sections/AboutUs'
import Service from '../components/sections/Service'
import BenefitsSection from '../components/sections/BenefitsSection'
import PartnersSection from '../components/sections/PartnersSection'
import SplitInnovationSection from '../components/sections/SplitInnovationSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import AiFeatureSection from '../components/sections/AiFeatureSection'
import BlogInsightsSection from '../components/sections/BlogInsightsSection'
import FinalCTASection from '../components/sections/FinalCTASection'

import FadeIn from '../components/FadeIn'

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <FadeIn>
        <AboutUs />
      </FadeIn>
      <FadeIn>
        <Service />
      </FadeIn>
      <FadeIn>
        <BenefitsSection />
      </FadeIn>
      <FadeIn>
        <PartnersSection />
      </FadeIn>
      <FadeIn>
        <SplitInnovationSection />
      </FadeIn>
      <FadeIn>
        <TestimonialsSection />
      </FadeIn>
      <FadeIn>
        <AiFeatureSection />
      </FadeIn>
      <FadeIn>
        <BlogInsightsSection />
      </FadeIn>
      <FadeIn>
        <FinalCTASection />
      </FadeIn>
    </>
  )
}

export default HomePage

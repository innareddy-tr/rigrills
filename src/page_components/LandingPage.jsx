import React from 'react'
import Hero from '@/components/Hero'
import Highlights from '@/components/Highlights'
import ProtectionGallery from '@/components/ProtectionGallery'
import Specializations from '@/components/Specializations'
import Statement from '@/components/Statement'
import Achievements from '@/components/Achievements'
import KeyProjects from '@/components/KeyProjects'
import WhyChooseUs from '@/components/WhyChooseUs'
import OurPartners from '@/components/OurPartners'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import BlogSection from '@/components/BlogSection'
import ContactUs from '@/components/ContactUs'
import CtaSection from '@/components/CtaSection'

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <Hero />
        <ProtectionGallery />
        <Highlights />
        <Specializations />
        <Statement />
        <Achievements />
        <KeyProjects />
        <WhyChooseUs />
        <OurPartners />
        <Testimonials />
        <FAQ />
        <BlogSection />
        <ContactUs />
        <CtaSection />
      </main>
    </div>
  )
}

export default LandingPage

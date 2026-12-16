import React from 'react'
import { FeaturedWorkSection } from '../components/sections/FeaturedWorkSection'
import { SkillsSection } from '../components/sections/SkillsSection'
import { HowIWorkSection } from '../components/sections/HowIWorkSection'
import { JourneySection } from '../components/sections/JourneySection'
import { ContactSection } from '../components/sections/ContactSection'

export default function HomeBelowFold() {
  return (
    <>
      {/* 4. Selected Projects Grid */}
      <FeaturedWorkSection />

      {/* 5. Tech Stack Strip & Grouped Chips */}
      <SkillsSection />

      {/* 6. How I Work */}
      <HowIWorkSection />

      {/* 7. My Story Timeline */}
      <JourneySection />

      {/* 8. Contact CTA */}
      <ContactSection />
    </>
  )
}

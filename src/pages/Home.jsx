import React from "react"
import { Hero } from "../components/Hero"
import { AboutSection } from "../components/AboutSection"
import { ServicesSection } from "../components/ServicesSection"
import { CategoryCardsSection } from "../components/CategoryCardsSection"
import { FeaturesRow } from "../components/FeaturesRow"
import { Newsletter } from "../components/Newsletter"

export const Home = () => {
  return (
    <main>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <CategoryCardsSection />
      <FeaturesRow />
      <Newsletter />
    </main>
  )
}
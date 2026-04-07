"use client"

import { useState } from "react"
import { Header } from "@/components/landing/header"
import { HeroSection } from "@/components/landing/hero-section"
import { FeaturesSection } from "@/components/landing/features-section"
import { ProductsSection } from "@/components/landing/products-section"
import { PricingSection } from "@/components/landing/pricing-section"
import { TestimonialsSection } from "@/components/landing/testimonials-section"
import { CTASection } from "@/components/landing/cta-section"
import { Footer } from "@/components/landing/footer"
import { ChatWidget } from "@/components/landing/chat-widget"

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false)

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <ProductsSection />
      <PricingSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
      <ChatWidget isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
    </main>
  )
}

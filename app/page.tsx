"use client"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Promotions from "@/components/promotions"
import FeaturedItems from "@/components/featured-items"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Promotions />
      <FeaturedItems />
      <Footer />
    </main>
  )
}

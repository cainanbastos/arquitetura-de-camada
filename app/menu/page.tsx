"use client"
import Navigation from "@/components/navigation"
import MenuCatalog from "@/components/menu-catalog"
import Footer from "@/components/footer"

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <MenuCatalog />
      <Footer />
    </main>
  )
}

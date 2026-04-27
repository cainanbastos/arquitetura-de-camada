"use client"
import Navigation from "@/components/navigation"
import ShoppingCart from "@/components/shopping-cart"
import Footer from "@/components/footer"

export default function CartPage() {
  return (
    <main className="min-h-screen bg-background">
    <Navigation />
    <ShoppingCart />
    <Footer />
    </main>
  )
}

"use client"
import Navigation from "@/components/navigation"
import ContactForm from "@/components/contact-form"
import Footer from "@/components/footer"

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <ContactForm />
      <Footer />
    </main>
  )
}

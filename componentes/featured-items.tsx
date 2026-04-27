"use client"

import { useState } from "react"
import { Plus } from "lucide-react"

export default function FeaturedItems() {
  const [items] = useState([
    {
      id: 1,
      name: "Grilled Salmon",
      price: 18.99,
      image: "/grilled-salmon-fish.jpg",
      description: "Fresh Atlantic salmon with lemon butter sauce",
    },
    {
      id: 2,
      name: "Margherita Pizza",
      price: 14.99,
      image: "/margherita-pizza.png",
      description: "Classic pizza with fresh mozzarella and basil",
    },
    {
      id: 3,
      name: "Caesar Salad",
      price: 12.99,
      image: "/caesar-salad.png",
      description: "Crisp romaine with parmesan and croutons",
    },
    {
      id: 4,
      name: "Ribeye Steak",
      price: 24.99,
      image: "/grilled-ribeye.png",
      description: "Premium cut with garlic mashed potatoes",
    },
  ])

  const addToCart = (item: any) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    cart.push(item)
    localStorage.setItem("cart", JSON.stringify(cart))
    alert(`${item.name} added to cart!`)
    window.dispatchEvent(new Event("cartUpdated"))
  }

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-balance">Featured Items</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-card text-card-foreground rounded-lg overflow-hidden shadow-md hover:shadow-lg transition"
            >
              <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">{item.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-primary">${item.price}</span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-primary text-primary-foreground p-2 rounded-lg hover:opacity-90 transition"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

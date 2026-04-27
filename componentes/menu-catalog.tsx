"use client"

import { useState } from "react"
import { Plus } from "lucide-react"

export default function MenuCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const menuItems = [
    // Appetizers
    {
      id: 1,
      name: "Bruschetta",
      price: 8.99,
      image: "/tomato-basil-bruschetta.png",
      description: "Toasted bread with tomatoes, garlic, and basil",
      category: "appetizers",
    },
    {
      id: 2,
      name: "Calamari Fritti",
      price: 10.99,
      image: "/fried-calamari-rings.jpg",
      description: "Crispy fried squid with marinara sauce",
      category: "appetizers",
    },
    {
      id: 3,
      name: "Mozzarella Sticks",
      price: 7.99,
      image: "/fried-mozzarella-sticks.jpg",
      description: "Golden fried cheese with marinara dipping sauce",
      category: "appetizers",
    },
    // Main Courses
    {
      id: 4,
      name: "Grilled Salmon",
      price: 18.99,
      image: "/grilled-salmon-fillet-with-lemon.jpg",
      description: "Fresh Atlantic salmon with lemon butter sauce",
      category: "mains",
    },
    {
      id: 5,
      name: "Ribeye Steak",
      price: 24.99,
      image: "/grilled-ribeye.png",
      description: "Premium cut with garlic mashed potatoes",
      category: "mains",
    },
    {
      id: 6,
      name: "Margherita Pizza",
      price: 14.99,
      image: "/margherita-pizza.png",
      description: "Classic pizza with fresh mozzarella and basil",
      category: "mains",
    },
    {
      id: 7,
      name: "Chicken Parmesan",
      price: 16.99,
      image: "/chicken-parmesan-with-pasta.jpg",
      description: "Breaded chicken with marinara and melted cheese",
      category: "mains",
    },
    {
      id: 8,
      name: "Pasta Carbonara",
      price: 15.99,
      image: "/creamy-pasta-carbonara.png",
      description: "Creamy pasta with bacon, eggs, and parmesan",
      category: "mains",
    },
    // Salads
    {
      id: 9,
      name: "Caesar Salad",
      price: 12.99,
      image: "/caesar-salad-croutons.png",
      description: "Crisp romaine with parmesan and croutons",
      category: "salads",
    },
    {
      id: 10,
      name: "Greek Salad",
      price: 13.99,
      image: "/greek-salad-feta.png",
      description: "Fresh vegetables with feta cheese and olives",
      category: "salads",
    },
    {
      id: 11,
      name: "Caprese Salad",
      price: 11.99,
      image: "/caprese-salad-with-mozzarella.jpg",
      description: "Tomatoes, mozzarella, and fresh basil",
      category: "salads",
    },
    // Desserts
    {
      id: 12,
      name: "Tiramisu",
      price: 7.99,
      image: "/classic-tiramisu.png",
      description: "Classic Italian dessert with mascarpone and cocoa",
      category: "desserts",
    },
    {
      id: 13,
      name: "Chocolate Lava Cake",
      price: 8.99,
      image: "/chocolate-lava-cake.png",
      description: "Warm chocolate cake with molten center",
      category: "desserts",
    },
    {
      id: 14,
      name: "Panna Cotta",
      price: 7.99,
      image: "/panna-cotta-dessert.jpg",
      description: "Creamy Italian custard with berry compote",
      category: "desserts",
    },
    // Beverages
    {
      id: 15,
      name: "Espresso",
      price: 3.99,
      image: "/espresso-coffee.jpg",
      description: "Strong Italian espresso shot",
      category: "beverages",
    },
    {
      id: 16,
      name: "Cappuccino",
      price: 4.99,
      image: "/cappuccino-coffee.png",
      description: "Espresso with steamed milk and foam",
      category: "beverages",
    },
    {
      id: 17,
      name: "Iced Tea",
      price: 3.49,
      image: "/iced-tea-with-lemon.png",
      description: "Refreshing iced tea with lemon",
      category: "beverages",
    },
  ]

  const categories = [
    { id: "all", label: "All Items" },
    { id: "appetizers", label: "Appetizers" },
    { id: "mains", label: "Main Courses" },
    { id: "salads", label: "Salads" },
    { id: "desserts", label: "Desserts" },
    { id: "beverages", label: "Beverages" },
  ]

  const filteredItems =
    selectedCategory === "all" ? menuItems : menuItems.filter((item) => item.category === selectedCategory)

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
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center text-balance">Our Menu</h1>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Explore our carefully curated selection of delicious dishes prepared with the finest ingredients
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-muted"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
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

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No items found in this category</p>
          </div>
        )}
      </div>
    </section>
  )
}

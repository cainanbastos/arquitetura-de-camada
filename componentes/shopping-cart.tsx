"use client"

import { useState, useEffect } from "react"
import { Trash2, Plus, Minus } from "lucide-react"
import Link from "next/link"

interface CartItem {
  id: number
  name: string
  price: number
  image: string
  description: string
  category: string
}

export default function ShoppingCart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load cart from localStorage on mount
  useEffect(() => {
    const loadCart = () => {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]")
      setCartItems(cart)
      setIsLoading(false)
    }

    loadCart()

    // Listen for cart updates from other components
    const handleCartUpdate = () => {
      loadCart()
    }

    window.addEventListener("cartUpdated", handleCartUpdate)
    return () => window.removeEventListener("cartUpdated", handleCartUpdate)
  }, [])

  const removeItem = (index: number) => {
    const updatedCart = cartItems.filter((_, i) => i !== index)
    setCartItems(updatedCart)
    localStorage.setItem("cart", JSON.stringify(updatedCart))
    window.dispatchEvent(new Event("cartUpdated"))
  }

  const updateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(index)
      return
    }

    const updatedCart = [...cartItems]
    // Create a new item object with the updated quantity
    updatedCart[index] = {
      ...updatedCart[index],
      quantity: quantity,
    }
    setCartItems(updatedCart)
    localStorage.setItem("cart", JSON.stringify(updatedCart))
  }

  const getItemQuantity = (index: number) => {
    return (cartItems[index] as any).quantity || 1
  }

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item, index) => {
      return total + item.price * getItemQuantity(index)
    }, 0)
  }

  const subtotal = calculateSubtotal()
  const tax = subtotal * 0.08 // 8% tax
  const total = subtotal + tax

  if (isLoading) {
    return (
      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-muted-foreground">Loading cart...</p>
        </div>
      </section>
    )
  }

  if (cartItems.length === 0) {
    return (
      <section className="py-12 md:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <h1 className="text-4xl font-bold mb-4">Shopping Cart</h1>
            <p className="text-muted-foreground text-lg mb-8">Your cart is empty</p>
            <Link
              href="/menu"
              className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:opacity-90 transition font-semibold"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-12">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <div key={index} className="bg-card text-card-foreground rounded-lg p-4 shadow-md flex gap-4">
                  {/* Product Image */}
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />

                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-1">{item.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
                    <p className="text-lg font-bold text-primary">${item.price.toFixed(2)}</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeItem(index)}
                      className="text-destructive hover:opacity-80 transition p-2"
                    >
                      <Trash2 size={20} />
                    </button>

                    <div className="flex items-center gap-2 bg-secondary rounded-lg p-1">
                      <button
                        onClick={() => updateQuantity(index, getItemQuantity(index) - 1)}
                        className="p-1 hover:opacity-80 transition"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center font-semibold">{getItemQuantity(index)}</span>
                      <button
                        onClick={() => updateQuantity(index, getItemQuantity(index) + 1)}
                        className="p-1 hover:opacity-80 transition"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    {/* Item Total */}
                    <p className="font-semibold">${(item.price * getItemQuantity(index)).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping Button */}
            <Link href="/menu" className="inline-block mt-8 text-primary hover:opacity-80 transition font-semibold">
              ← Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card text-card-foreground rounded-lg p-6 shadow-md sticky top-20">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax (8%)</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between mb-6 text-lg">
                <span className="font-bold">Total</span>
                <span className="font-bold text-primary">${total.toFixed(2)}</span>
              </div>

              <button className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:opacity-90 transition font-semibold mb-3">
                Proceed to Checkout
              </button>

              <button className="w-full bg-secondary text-secondary-foreground py-3 rounded-lg hover:opacity-90 transition font-semibold">
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Hero() {
  return (
    <section className="relative h-96 md:h-[500px] bg-gradient-to-r from-primary to-primary/80 text-primary-foreground overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url(/placeholder.svg?height=500&width=1200&query=delicious%20food%20banner)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">Welcome to FoodHub</h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl text-balance">
          Discover delicious meals delivered fresh to your door. Order now and enjoy exclusive discounts!
        </p>
        <div className="flex gap-4">
          <a
            href="/menu"
            className="bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition"
          >
            Order Now
          </a>
          <a
            href="#promotions"
            className="border-2 border-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary-foreground/10 transition"
          >
            View Deals
          </a>
        </div>
      </div>
    </section>
  )
}

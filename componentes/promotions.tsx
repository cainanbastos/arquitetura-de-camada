export default function Promotions() {
  const promotions = [
    {
      id: 1,
      title: "20% Off First Order",
      description: "Use code WELCOME20 at checkout",
      discount: "20%",
    },
    {
      id: 2,
      title: "Free Delivery",
      description: "On orders over $30",
      discount: "FREE",
    },
    {
      id: 3,
      title: "Happy Hour Special",
      description: "50% off appetizers 4-6 PM",
      discount: "50%",
    },
  ]

  return (
    <section id="promotions" className="py-12 md:py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-balance">Special Promotions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {promotions.map((promo) => (
            <div
              key={promo.id}
              className="bg-card text-card-foreground p-6 rounded-lg shadow-md hover:shadow-lg transition"
            >
              <div className="text-4xl font-bold text-primary mb-4">{promo.discount}</div>
              <h3 className="text-xl font-semibold mb-2">{promo.title}</h3>
              <p className="text-muted-foreground">{promo.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

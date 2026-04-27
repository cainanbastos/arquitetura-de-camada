export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4">FoodHub</h3>
            <p className="text-sm opacity-80">Delivering delicious meals to your doorstep.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="hover:opacity-80 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/menu" className="hover:opacity-80 transition">
                  Menu
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:opacity-80 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Hours</h4>
            <ul className="space-y-2 text-sm">
              <li>Mon-Fri: 11am - 10pm</li>
              <li>Sat-Sun: 12pm - 11pm</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>Phone: (555) 123-4567</li>
              <li>Email: info@foodhub.com</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-80">
          <p>&copy; 2025 FoodHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

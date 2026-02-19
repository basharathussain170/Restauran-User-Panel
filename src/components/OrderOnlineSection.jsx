const categories = [
  {
    title: 'KIDS MENU',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
  },
  {
    title: 'SOUPS',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop',
  },
  {
    title: 'INDIAN MEALS',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop',
  },
  {
    title: 'DESSERTS',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop',
  },
  {
    title: 'NON ALCOHOLIC DRINKS',
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop',
  },
  {
    title: 'DRINKS',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop',
  },
]

function OrderOnlineSection() {
  return (
    <section className="py-16 md:py-24 bg-gray-50" id="order-online">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-gold font-semibold mb-4">
          Classic Indian ingredients with a contemporary twist
        </p>
        <a
          href="#"
          className="text-2xl md:text-3xl font-bold text-gray-900 uppercase underline hover:text-gold transition-colors inline-block mb-12"
        >
          ORDER ONLINE
        </a>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((cat) => (
            <a
              key={cat.title}
              href="#"
              className="group block rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span className="absolute bottom-0 left-0 right-0 text-white font-bold text-sm uppercase p-3 text-center">
                  {cat.title}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OrderOnlineSection

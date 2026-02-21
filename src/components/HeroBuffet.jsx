const buffetImg = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=600&fit=crop'

function HeroBuffet() {
  return (
    <section className="relative">
      <div className="relative h-48 md:h-64 overflow-hidden">
        <img
          src={buffetImg}
          alt=""
          className="w-full h-full object-cover blur-[2px]"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <div className="bg-gold py-12 md:py-16 text-center text-white">
        <p className="text-sm md:text-base tracking-widest uppercase mb-4 font-semibold">
          7 DAYS OF FLAVORS!
        </p>
        <p className="text-xl md:text-2xl font-bold mb-1">
          ENJOY OUR LUNCH BUFFET (11:00 AM – 3:00 PM)
        </p>
        <p className="text-xl md:text-2xl font-bold mb-8">
          & À LA CARTE DINING (4:30 PM - 9:30 PM)
        </p>
        <a
          href="#order-online"
          className="inline-block bg-amber-100 text-gray-900 font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-amber-50 transition-colors uppercase tracking-wide"
        >
          Order Now
        </a>
      </div>
    </section>
  )
}

export default HeroBuffet

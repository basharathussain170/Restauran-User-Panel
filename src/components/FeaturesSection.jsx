const features = [
  {
    icon: (
      <svg className="w-14 h-14 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    title: 'MENU FOR EVERY TASTE',
    desc: 'A Delicious Variety to Satisfy Every Craving',
  },
  {
    icon: (
      <svg className="w-14 h-14 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    title: 'ALWAYS FRESH INGREDIENTS',
    desc: 'We believe that great food starts with great ingredients.',
  },
  {
    icon: (
      <svg className="w-14 h-14 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      </svg>
    ),
    title: 'EXPERIENCED CHEFS',
    desc: 'Crafted by an Expert - Inspired by Passion',
  },
]

function FeaturesSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="border-t border-dashed border-gray-300" />
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        <p className="text-gold text-sm font-semibold tracking-widest uppercase text-center mb-2">
          FEATURES
        </p>
        <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
        <h2 className="text-2xl md:text-4xl font-bold text-black uppercase text-center mb-4">
          WHY PEOPLE CHOOSE US
        </h2>
        <p className="text-gray-700 text-center max-w-2xl mx-auto mb-16">
          Our guests choose us not just for the food, but for the complete experience.
        </p>
        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {features.map((f) => (
            <div key={f.title} className="text-center">
              <div className="text-gray-900 mb-4">{f.icon}</div>
              <h3 className="text-lg font-bold text-black uppercase mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-dashed border-gray-300" />
    </section>
  )
}

export default FeaturesSection

const aboutImg = 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800&h=600&fit=crop'

function AboutSection() {
  return (
    <section className="py-16 md:py-24 bg-white" id="about-us">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <img
              src={aboutImg}
              alt="Authentic Indian cuisine"
              className="w-full h-72 md:h-96 object-cover rounded-lg shadow-xl"
            />
          </div>
          <div className="order-1 md:order-2">
            <div className="w-12 h-0.5 bg-gold mb-4" />
            <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-4">
              ABOUT US
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 leading-tight">
              EXPERIENCE THE PERFECT BLEND OF TASTE, AMBIANCE, AND HOSPITALITY.
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              At The Second Wife, we are committed to crafting each dish with the finest ingredients, 
              creating a warm and inviting environment, and delivering an exceptional dining experience 
              that keeps our guests coming back.
            </p>
            <a
              href="#"
              className="inline-block bg-gold text-white font-bold py-3 px-8 rounded uppercase tracking-wider hover:bg-gold-dark transition-colors mb-8"
            >
              Read More
            </a>
            <div className="flex gap-3">
              {[
                { label: 'Facebook', icon: 'f' },
                { label: 'Instagram', icon: 'IG' },
                { label: 'X', icon: '𝕏' },
                { label: 'YouTube', icon: '▶' },
                { label: 'Pinterest', icon: 'P' },
              ].map(({ label, icon }) => (
                <a
                  key={label}
                  href="#"
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-gold transition-colors text-sm font-bold"
                  aria-label={label}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection

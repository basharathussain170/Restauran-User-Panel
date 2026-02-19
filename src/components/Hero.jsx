import { IMAGES } from '../config'

function Hero() {
  const heroImg = IMAGES.hero
  const fallbackImg = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop'

  return (
    <section className="relative min-h-screen flex items-center justify-center" id="home">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt=""
          className="w-full h-full object-cover blur-[3px]"
          onError={(e) => { e.target.src = fallbackImg }}
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
      <div className="relative z-10 text-center text-white px-8 py-8 max-w-2xl">
        <h2 className="font-serif text-[clamp(2.5rem,6vw,4rem)] font-bold text-hero-green mb-1">
          WELCOME
        </h2>
        <h2 className="font-serif text-[clamp(1.5rem,4vw,2.5rem)] font-bold text-hero-green mb-1">
          TO
        </h2>
        <h1 className="font-serif text-[clamp(3rem,9vw,6rem)] font-bold text-hero-green tracking-wide mb-4">
          THE SECOND WIFE
        </h1>
        <div className="w-[120px] h-px bg-white my-4 mx-auto" />
        <div className="my-6">
          <div className="w-[120px] h-px bg-white mb-4 mx-auto" />
          <p className="text-[clamp(0.8rem,2vw,1rem)] tracking-[0.15em] uppercase mb-2">
            SHE ATE IN PEACE — BECAUSE
          </p>
          <p className="text-[clamp(1rem,2.5vw,1.35rem)] font-bold tracking-wider uppercase">
            THE SECOND WIFE COOKED IN STYLE!
          </p>
        </div>
        <p className="text-[clamp(0.85rem,1.5vw,1rem)] leading-relaxed mt-8 max-w-[700px] mx-auto">
          She deserves more than just a break—she deserves flavor crafted with care. At The Second Wife,
          every dish is a love letter from our kitchen to your table. Let her sit back, savor, and be
          truly served — because the second wife cherish and honors her devotion, resilience and wisdom.
        </p>
      </div>
    </section>
  )
}

export default Hero

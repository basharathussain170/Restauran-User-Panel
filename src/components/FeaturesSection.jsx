const features = [
  {
    icon: (
      <svg
        className="w-16 h-16 mx-auto"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
        />
      </svg>
    ),
    title: "MENU FOR EVERY TASTE",
    desc: "A Delicious Variety to Satisfy Every Craving",
  },
  {
    icon: (
      <svg
        className="w-16 h-16 mx-auto"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
        />
      </svg>
    ),
    title: "ALWAYS FRESH INGREDIENTS",
    desc: "We believe that great food starts with great ingredients.",
  },
  {
    icon: (
      <svg
        className="w-16 h-16 mx-auto"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
        />
      </svg>
    ),
    title: "EXPERIENCED CHEFS",
    desc: "Crafted by an Expert - Inspired by Passion",
  },
];

function FeaturesSection() {
  return (
    <section className="py-12 md:py-20 bg-white">
     <div className="mx-10 md:mx-[120px] h-[2px] bg-[linear-gradient(to_right,#9ca3af_0,#9ca3af_5px,transparent_5px,transparent_12px)] bg-[length:12px_2px] bg-repeat-x" />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-14 pb-10">
        {/* top line */}
        <div className="w-16 h-0.5 bg-[#DA8700] mx-auto mb-3" />

        <p className="text-black text-sm font-cinzel font-semibold tracking-widest uppercase text-center mb-3">
          FEATURES
        </p>

        <h2 className="text-2xl sm:text-3xl md:text-3xl font-cinzel font-bold text-black uppercase text-center mb-4 leading-snug">
          WHY PEOPLE CHOOSE US
        </h2>

        <p className="text-gray-700 text-center text-lg max-w-2xl mx-auto mb-14 px-2">
          Our guests choose us not just for the food, but for the complete
          experience.
        </p>

        {/* responsive grid FIX */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
          {features.map((f) => (
            <div
              key={f.title}
              className="text-center max-w-sm mx-auto"
            >
              <div className="text-gray-900 mb-5">{f.icon}</div>

              <h3 className="text-lg md:text-xl font-bold text-black uppercase mb-2">
                {f.title}
              </h3>

              <p className="text-gray-600 text-sm md:text-base">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

     <div className="mx-10 md:mx-[120px] h-[2px] bg-[linear-gradient(to_right,#9ca3af_0,#9ca3af_5px,transparent_5px,transparent_12px)] bg-[length:12px_2px] bg-repeat-x" />
    </section>
  );
}

export default FeaturesSection;
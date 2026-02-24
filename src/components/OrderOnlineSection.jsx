const categories = [
  {
    title: "KIDS MENU",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
  },
  {
    title: "SOUPS",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
  },
  {
    title: "INDIAN MEALS",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop",
  },
  {
    title: "KIDS MENU",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
  },
  {
    title: "SOUPS",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop",
  },
  {
    title: "INDIAN MEALS",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop",
  },
  {
    title: "DESSERTS",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
  },
  {
    title: "NON ALCOHOLIC DRINKS",
    image:
      "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop",
  },
  {
    title: "DRINKS",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop",
  },
];

function OrderOnlineSection() {
  return (
    <section className="py-12 md:py-18 bg-gray-50" id="order-online">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 text-center">
        {/* heading */}
        <p className="text-[#c47a1b] font-semibold mb-5 text-2xl">
          Classic Indian ingredients with a contemporary twist
        </p>

        <a
          href="#"
          className="relative text-2xl font-cinzel md:text-2xl font-bold text-gray-900 uppercase inline-block mb-12 hover:text-[#c47a1b] transition"
        >
          <span className="relative z-10 px-6 py-4">ORDER ONLINE</span>

          {/* Top Line */}
          <span className="absolute left-0 -top-2 w-full h-[1.5px] bg-black"></span>

          {/* Bottom Line */}
          <span className="absolute left-0 -bottom-2 w-full h-[1.5px] bg-black"></span>
        </a>

        {/* SCROLL ON ALL SCREENS */}
        <div className="flex overflow-x-auto gap-4 md:gap-6 lg:gap-8 pb-4 scrollbar-hide">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="
              flex-shrink-0
              w-[150px]       /* mobile */
              sm:w-[170px]
              md:w-[220px]
              lg:w-[260px]
              xl:w-[300px]    /* big screen */
"
            >
              <Card cat={cat} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/*  reusable card */
function Card({ cat }) {
  return (
    <a
      href="#"
      className="group block rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={cat.image}
          alt={cat.title}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
        />

        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 via-black/30 to-transparent backdrop-blur-sm" />

        <span className="absolute bottom-4 left-0 right-0 text-white font-semibold text-sm uppercase tracking-wide text-center">
          {cat.title}
        </span>
      </div>
    </a>
  );
}

export default OrderOnlineSection;

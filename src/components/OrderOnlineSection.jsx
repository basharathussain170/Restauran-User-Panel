import kidsMenu from "../assets/onlineOrder/kidsMenu.avif"
import soups from "../assets/onlineOrder/soup.avif"
import indianFood from "../assets/onlineOrder/indianFood.jpg"
import desert from "../assets/onlineOrder/desert.avif"
import nonAlchohol from "../assets/onlineOrder/nonAlchohol.avif"
import drinks from "../assets/onlineOrder/drinks.avif"

const categories = [
  {
    title: "Kids Menu",
    image:kidsMenu,
  },
  {
    title: "Soups",
    image:soups,
  },
  {
    title: "Indian Meals",
    image: indianFood,
  },
  {
    title: "Desserts",
    image: desert,
  },
  {
    title: "Non Alcoholic Drinks",
    image: nonAlchohol,
  },
  {
    title: "Drinks",
    image: drinks,
  },
];

function Card({ cat }) {
  return (
    <div className="group flex-shrink-0 w-[220px] sm:w-[240px] md:w-[270px] lg:w-[300px] rounded-2xl overflow-hidden relative h-[320px] sm:h-[350px] md:h-[390px] lg:h-[420px] border-[3px] border-gray-500 cursor-pointer">
      <img
        src={cat.image}
        alt={cat.title}
        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
      />
      <div className="absolute bottom-0 inset-x-0 py-2 bg-black/20 backdrop-blur-lg text-center">
        <span className="text-white text-sm sm:text-base  uppercase tracking-widest font-cinzel">
          {cat.title}
        </span>
      </div>
    </div>
  );
}

export default function OrderOnlineSection() {
  return (
    <section className="py-1" id="order-online">
      <div className="text-center mb-10 px-4">
        <p className="text-[#da8700] font-semibold text-2xl mb-4">
          Classic Indian ingredients with a contemporary twist
        </p>
        <div className="relative inline-block px-8 py-2">
          <span className="absolute top-0 left-0 right-0 h-[1.5px] bg-gray-500" />
          <span className="font-cinzel font-bold text-xl uppercase tracking-widest text-gray-900">
            Order Online
          </span>
          <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gray-500" />
        </div>
      </div>

      {/* Scrollable row — scrollbar hidden */}
      <div className="flex overflow-x-auto gap-3 sm:gap-4 px-4 sm:px-6 pb-4 scrollbar-hide">
        {categories.map((cat, i) => (
          <Card key={i} cat={cat} />
        ))}
      </div>
    </section>
  );
}

import React from "react";
import { useNavigate } from 'react-router-dom';
import avacado from "../assets/feature/avacado.png";
import chicken_biryani from "../assets/feature/chicken_biryani.png";
import subz_biryani from "../assets/feature/subz_biryani.png";
import butter_Chicken from "../assets/feature/butter_Chicken.png";
import checken_soup from "../assets/feature/chicken_soup.png";
import kashmiri_rogan from "../assets/feature/kashmiri_rogan.png";
const dishes = [
  {
    id: 1,
    name: "Avocado Chicken Olive Salad",
    price: 12.99,
    image: avacado,
    description:
      "Juliennes of Avacado, cucumber, olives, bell pepper, sheared marinated chicken, fresh garden mix with honey mustard dressing",
  },
  {
    id: 2,
    name: "Chicken Biryani",
    price: 28.99,
    image: chicken_biryani,
    description:
      "Marinated chicken in yoghurt, biryani spices, cooked together with basmati rice and ghee",
  },
  {
    id: 3,
    name: "Subz Biryani",
    price: 26.99,
    image: subz_biryani,
    description:
      "A savory mix of roasted garlic, onions, and mixed herbs, served in a comforting broth. A true flavor-packed classic.",
  },
  {
    id: 4,
    name: "Chicken Soup",
    price: 16.99,
    image: checken_soup,
    description:
      "A refreshing combination of tangy citrus fruits, crunchy greens, and a light honey-lime dressing. Bursting with freshness!",
  },
  {
    id: 5,
    name: "Kashmiri Rogan Josh",
    price: 25.99,
    image: kashmiri_rogan,
    description:
      "Kashmiri delicacy of boneless lamb cubes in flavored onion tomato gravy",
  },
  {
    id: 6,
    name: "Butter Chicken",
    price: 18.99,
    image: butter_Chicken,
    description: "Grilled chicken tikka cooked in Creamy tomato butter sauce",
  },
];

const FeaturedDishes = () => {
  const navigate =useNavigate();
  return (
    <section className="bg-white py-12 px-4 sm:px-6 md:px-16 overflow-hidden">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-[#da8700] font-sansita text-xl md:text-2xl font-semibold">
          The Second Wife's Featured Dishes
        </h2>

        {/* Wrapper */}
        <div>
          <div className="inline-block w-full md:w-auto">
            {/* Top Line */}
            <div className="border-t-2 border-black mb-1 w-full"></div>

            {/* Heading */}
            <h3 className="font-cinzel text-xl font-bold uppercase leading-snug text-black">
              <span className="text-[1.2em] leading-none">I</span>ndulgent.{" "}
              <span className="text-[1.2em] leading-none">I</span>rresistible.{" "}
              <span className="text-[1.2em] leading-none">I</span>mpossible{" "}
              <span className="text-[1.2em] leading-none">T</span>o{" "}
              <span className="text-[1.2em] leading-none">f</span>orget.
            </h3>

            {/* Bottom Line */}
            <div className="border-t-2 border-black mt-1 w-full"></div>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="grid md:grid-cols-2 gap-8">
        {dishes.map((item) => (
          <div key={item.id} className="flex gap-4 items-start min-w-0">
            {/* Image */}
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 md:w-28 md:h-28 rounded-full object-cover shrink-0"
            />

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Title + Line + Price */}
              <div className="flex items-start min-w-0">
                {/* Title (wrap allowed) */}
                <h4 className="text-[#da8700] font-cinzel text-sm md:text-lg uppercase font-semibold flex-1 min-w-0 leading-snug break-words">
                  {item.name}
                </h4>

                {/* Line (fixed same for all) */}
                <div className="border-b-2 border-gray-600 mx-1 flex-1 mt-4"></div>

                {/* Price (fixed width) */}
                <span className="text-[#da8700] font-semibold w-[70px] shrink-0 text-right">
                  ${item.price}
                </span>
              </div>

              {/* Description */}
              <p className="mt-3 text-gray-800 text-base md:text-xl">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-16">
        <div className="inline-block w-full max-w-[340px] group cursor-pointer">
          {/* Top Line */}
          <div className="h-[1.5px] bg-[#da8700] w-[70%] mx-auto"></div>

          <button className="font-cinzel text-xl tracking-wider uppercase w-[70%] mx-auto block transition-colors duration-300 group-hover:bg-gray-100 py-1" onClick={()=>navigate("/menu")}>
            View Full Menu
          </button>

          {/* Bottom Line */}
          <div className="h-[1.5px] bg-[#da8700] w-[70%] mx-auto"></div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDishes;

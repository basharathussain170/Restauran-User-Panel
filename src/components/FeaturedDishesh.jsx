import React from "react";

const dishes = [
  {
    id: 1,
    name: "Avocado Chicken Olive Salad",
    price: 11.99,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    description:
      "Juliennes of avocado, cucumber, olives, bell pepper, sheared marinated chicken with honey mustard dressing.",
  },
  {
    id: 1,
    name: "Avocado Chicken Olive Salad",
    price: 11.99,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    description:
      "Juliennes of avocado, cucumber, olives, bell pepper, sheared marinated chicken with honey mustard dressing.",
  },
  {
    id: 2,
    name: "Chicken Biryani",
    price: 21.99,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    description:
      "Marinated chicken in yoghurt and biryani spices cooked with basmati rice and ghee.",
  },
  {
    id: 3,
    name: "Subz Biryani",
    price: 18.99,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    description:
      "A savory mix of roasted garlic, onions, and mixed herbs served in a comforting broth.",
  },
  {
    id: 4,
    name: "Butter Chicken",
    price: 18.99,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    description: "Grilled chicken tikka cooked in creamy tomato butter sauce.",
  },
  {
    id: 5,
    name: "Kashmiri Rogan Josh",
    price: 20.99,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    description:
      "Boneless lamb cubes cooked in rich onion tomato gravy with Kashmiri spices.",
  },
  {
    id: 6,
    name: "Chicken Soup",
    price: 12.99,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    description:
      "Refreshing combination of tangy citrus, crunchy greens and light honey-lime dressing.",
  },
  {
    id: 7,
    name: "Paneer Tikka",
    price: 15.99,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    description:
      "Cottage cheese cubes marinated in spices and grilled to perfection.",
  },
  {
    id: 8,
    name: "Mutton Seekh Kebab",
    price: 19.99,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    description:
      "Minced mutton blended with herbs and spices, grilled on skewers.",
  },
  {
    id: 9,
    name: "Dal Makhani",
    price: 14.99,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    description:
      "Slow-cooked black lentils simmered in creamy butter and tomato gravy.",
  },
  {
    id: 10,
    name: "Veg Manchurian",
    price: 13.99,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    description: "Crispy vegetable balls tossed in spicy Indo-Chinese sauce.",
  },
];

const FeaturedDishes = () => {
  return (
    <section className="bg-white py-12 px-4 sm:px-6 md:px-16 overflow-hidden">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-[#c47a1b] font-sansita text-xl md:text-2xl font-semibold">
          The Second Wife's Featured Dishes
        </h2>

        {/* Wrapper */}
        <div className="mt-6">
          <div className="inline-block w-full md:w-auto">
            {/* Top Line */}
            <div className="border-t-2 border-black mb-3 w-full"></div>

            {/* Heading */}
            <h3 className="font-cinzel text-2xl font-bold uppercase leading-snug">
              Indulgent. Irresistible. Impossible to forget.
            </h3>

            {/* Bottom Line */}
            <div className="border-t-2 border-black mt-3 w-full"></div>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="grid md:grid-cols-2 gap-14">
        {dishes.map((item) => (
          <div key={item.id} className="flex gap-4 items-start min-w-0">
            {/* Image */}
            <img
              src={item.image}
              alt={item.name}
              className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover shrink-0"
            />

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Title + Line + Price */}
              <div className="flex items-start min-w-0">
                {/* Title (wrap allowed) */}
                <h4 className="text-[#c47a1b] font-cinzel text-base sm:text-lg md:text-xl uppercase font-semibold flex-1 min-w-0 leading-snug break-words">
                  {item.name}
                </h4>

                {/* Line (fixed same for all) */}
                <div className="border-b-2 border-gray-600 mx-3 flex-1 mt-4"></div>

                {/* Price (fixed width) */}
                <span className="text-[#c47a1b] font-semibold w-[70px] shrink-0 text-right">
                  ${item.price}
                </span>
              </div>

              {/* Description */}
              <p className="mt-3 text-gray-800 text-lg md:text-xl">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-16">
        <div className="inline-block w-full max-w-[340px]">
          {/* Top Line */}
          <div className="h-[1px] bg-[#c47a1b] w-full mb-4"></div>

          <button className="font-cinzel text-xl tracking-widest uppercase">
            View Full Menu
          </button>

          {/* Bottom Line */}
          <div className="h-[1px] bg-[#c47a1b] w-full mt-4"></div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDishes;

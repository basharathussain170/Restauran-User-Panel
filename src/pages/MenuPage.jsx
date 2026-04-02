import React, { useState, useEffect } from "react";
import tandoori_chicken from "../assets/menu/appetizer/tandoori_chicken.jpeg"

const categories = [
  "Appetizer & Tandoor",
  "Chatpate Affairs",
  "Soup & Salad",
  "Kids Menu",
  "Secret Biryani",
  "Main Course",
  "Lunch Special",
  "Naan & Beyond",
  "Accompaniments",
  "Desserts",
  "Beverages",
];

const menuData = {
  "Appetizer & Tandoor": [
    {
      id: 1,
      name: "Tandoori Chicken Full",
      price: "26.99",
      description:
        "Roasted chicken with bones & special blend of spicesRoasted chicken with bones & special blend of spices",
      image: tandoori_chicken,
    },
    {
      id: 2,
      name: "Paneer Tikka",
      price: "24.99",
      description: "Cottage cheese marinated with indian spices",
      image: "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c",
    },
    {
      id: 3,
      name: "Malai Chicken Tikka",
      price: "25.99",
      description: "Creamy marinated boneless chicken roasted in clay oven",
      image: "https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab",
    },
    {
      id: 4,
      name: "Honey Cauliflower",
      price: "17.99",
      description: "Crispy cauliflower tossed in honey chili sauce",
      image: "https://images.unsplash.com/photo-1604908811823-75a6b0c8df59",
    },
    {
      id: 5,
      name: "Seekh Kabab",
      price: "23.99",
      description: "Minced lamb blended with herbs & roasted cumin",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947",
    },
  ],

  "Chatpate Affairs": [
    {
      id: 6,
      name: "Papdi Chaat",
      price: "16.99",
      description: "Crispy wafers topped with yogurt & tamarind sauce",
      image: "https://images.unsplash.com/photo-1625944525533-473f1d21c81e",
    },
    {
      id: 7,
      name: "Aloo Tikki Chaat",
      price: "15.99",
      description: "Fried tikki served with chana & mint chutney",
      image: "https://images.unsplash.com/photo-1625944525533-473f1d21c81e",
    },
    {
      id: 8,
      name: "Bhel Puri",
      price: "13.99",
      description: "Puffed rice mixed with chutneys & spices",
      image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa9b8f",
    },
    {
      id: 9,
      name: "Dahi Puri",
      price: "14.99",
      description: "Crispy puris stuffed with yogurt & chutneys",
      image: "https://images.unsplash.com/photo-1625944525533-473f1d21c81e",
    },
    {
      id: 10,
      name: "Sev Puri",
      price: "14.99",
      description: "Crispy base topped with potatoes & sev",
      image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa9b8f",
    },
  ],

  "Soup & Salad": [
    {
      id: 11,
      name: "Tomato Basil Soup",
      price: "12.99",
      description: "Fresh tomato soup with basil herbs",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554",
    },
    {
      id: 12,
      name: "Sweet Corn Soup",
      price: "11.99",
      description: "Classic sweet corn soup with vegetables",
      image: "https://images.unsplash.com/photo-1604908554027-0cfc4e2c36f7",
    },
    {
      id: 13,
      name: "Green Salad",
      price: "10.99",
      description: "Fresh garden vegetables with olive dressing",
      image: "https://images.unsplash.com/photo-1551248429-40975aa4de74",
    },
    {
      id: 14,
      name: "Chicken Salad",
      price: "15.99",
      description: "Grilled chicken with lettuce & house dressing",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
    },
    {
      id: 15,
      name: "Hot & Sour Soup",
      price: "12.99",
      description: "Spicy and tangy vegetable soup",
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
    },
  ],

  "Kids Menu": [
    {
      id: 16,
      name: "Cheese Pizza",
      price: "9.99",
      description: "Classic cheese pizza for kids",
      image: "https://images.unsplash.com/photo-1548365328-5b849fa3f5aa",
    },
    {
      id: 17,
      name: "Chicken Nuggets",
      price: "8.99",
      description: "Crispy chicken nuggets with fries",
      image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086",
    },
    {
      id: 18,
      name: "French Fries",
      price: "6.99",
      description: "Golden crispy french fries",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    },
    {
      id: 19,
      name: "Mini Burger",
      price: "7.99",
      description: "Small burger with cheese & patty",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    },
    {
      id: 20,
      name: "Pasta Alfredo",
      price: "9.99",
      description: "Creamy white sauce pasta",
      image: "https://images.unsplash.com/photo-1525755662778-989d0524087e",
    },
  ],

  "Secret Biryani": [
    {
      id: 21,
      name: "Chicken Biryani",
      price: "18.99",
      description: "Traditional dum cooked chicken biryani",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
    },
    {
      id: 22,
      name: "Mutton Biryani",
      price: "21.99",
      description: "Spicy mutton layered rice",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
    },
    {
      id: 23,
      name: "Veg Biryani",
      price: "16.99",
      description: "Fragrant basmati rice with vegetables",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
    },
    {
      id: 24,
      name: "Prawn Biryani",
      price: "22.99",
      description: "Seafood flavored biryani",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
    },
    {
      id: 25,
      name: "Hyderabadi Biryani",
      price: "19.99",
      description: "Authentic hyderabadi style biryani",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
    },
  ],

  "Main Course": [
    {
      id: 26,
      name: "Butter Chicken",
      price: "19.99",
      description: "Creamy tomato based chicken curry",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
    },
    {
      id: 27,
      name: "Kadai Paneer",
      price: "17.99",
      description: "Paneer cooked with bell peppers & spices",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7",
    },
    {
      id: 28,
      name: "Dal Makhani",
      price: "15.99",
      description: "Slow cooked black lentils in butter gravy",
      image: "https://images.unsplash.com/photo-1627308595171-d1b5d67129c4",
    },
    {
      id: 29,
      name: "Chicken Curry",
      price: "18.99",
      description: "Traditional indian chicken curry",
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
    },
    {
      id: 30,
      name: "Shahi Paneer",
      price: "18.99",
      description: "Rich creamy paneer cooked in royal gravy",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7",
    },
  ],

  "Lunch Special": [
    {
      id: 31,
      name: "Veg Thali",
      price: "14.99",
      description: "Complete vegetarian platter with curry & rice",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
    },
    {
      id: 32,
      name: "Chicken Thali",
      price: "16.99",
      description: "Chicken curry served with rice & naan",
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
    },
    {
      id: 33,
      name: "Rajma Chawal",
      price: "13.99",
      description: "Kidney beans curry with steamed rice",
      image: "https://images.unsplash.com/photo-1627308595171-d1b5d67129c4",
    },
    {
      id: 34,
      name: "Chole Bhature",
      price: "15.99",
      description: "Spicy chickpeas served with fried bread",
      image: "https://images.unsplash.com/photo-1625944525533-473f1d21c81e",
    },
    {
      id: 35,
      name: "Paneer Wrap",
      price: "12.99",
      description: "Stuffed paneer wrap with mint chutney",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7",
    },
  ],

  "Naan & Beyond": [
    {
      id: 36,
      name: "Butter Naan",
      price: "3.99",
      description: "Soft naan brushed with butter",
      image: "https://images.unsplash.com/photo-1625944525533-473f1d21c81e",
    },
    {
      id: 37,
      name: "Garlic Naan",
      price: "4.99",
      description: "Naan topped with fresh garlic",
      image: "https://images.unsplash.com/photo-1625944525533-473f1d21c81e",
    },
    {
      id: 38,
      name: "Cheese Naan",
      price: "5.99",
      description: "Stuffed naan with melted cheese",
      image: "https://images.unsplash.com/photo-1625944525533-473f1d21c81e",
    },
    {
      id: 39,
      name: "Tandoori Roti",
      price: "2.99",
      description: "Whole wheat bread baked in clay oven",
      image: "https://images.unsplash.com/photo-1625944525533-473f1d21c81e",
    },
    {
      id: 40,
      name: "Lachha Paratha",
      price: "4.49",
      description: "Layered indian flatbread",
      image: "https://images.unsplash.com/photo-1625944525533-473f1d21c81e",
    },
  ],

  Accompaniments: [
    {
      id: 41,
      name: "Plain Rice",
      price: "4.99",
      description: "Steamed basmati rice",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
    },
    {
      id: 42,
      name: "Jeera Rice",
      price: "5.99",
      description: "Rice tempered with cumin seeds",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
    },
    {
      id: 43,
      name: "Raita",
      price: "3.99",
      description: "Yogurt with cucumber & spices",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
    },
    {
      id: 44,
      name: "Green Salad",
      price: "4.99",
      description: "Fresh sliced vegetables",
      image: "https://images.unsplash.com/photo-1551248429-40975aa4de74",
    },
    {
      id: 45,
      name: "Papad",
      price: "2.99",
      description: "Crispy roasted lentil wafer",
      image: "https://images.unsplash.com/photo-1625944525533-473f1d21c81e",
    },
  ],

  Desserts: [
    {
      id: 46,
      name: "Gulab Jamun",
      price: "8.99",
      description: "Traditional sweet soaked in sugar syrup",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
    },
    {
      id: 47,
      name: "Rasmalai",
      price: "9.99",
      description: "Soft paneer dumplings in saffron milk",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
    },
    {
      id: 48,
      name: "Chocolate Brownie",
      price: "7.99",
      description: "Warm chocolate brownie with ice cream",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0",
    },
    {
      id: 49,
      name: "Ice Cream",
      price: "6.99",
      description: "Vanilla, chocolate or mango flavor",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb",
    },
    {
      id: 50,
      name: "Kheer",
      price: "7.99",
      description: "Traditional rice pudding with dry fruits",
      image: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
    },
  ],

  Beverages: [
    {
      id: 51,
      name: "Mango Lassi",
      price: "5.99",
      description: "Refreshing mango yogurt drink",
      image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859",
    },
    {
      id: 52,
      name: "Sweet Lassi",
      price: "4.99",
      description: "Traditional sweet yogurt drink",
      image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859",
    },
    {
      id: 53,
      name: "Masala Chai",
      price: "3.99",
      description: "Indian spiced tea",
      image: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
    },
    {
      id: 54,
      name: "Cold Coffee",
      price: "6.99",
      description: "Chilled coffee blended with ice cream",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
    },
    {
      id: 55,
      name: "Fresh Lime Soda",
      price: "4.99",
      description: "Sparkling lime soda drink",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc",
    },
  ],
};

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [items, setItems] = useState([]);

  useEffect(() => {
    // In future replace this with fetch call
    // fetch(`/api/menu?category=${activeCategory}`)

    const data = menuData[activeCategory] || [];
    setItems(data);
  }, [activeCategory]);

  return (
    <div>
      {/* TOP HEADER SECTION */}
      <div className="text-center py-12 ">
        {/* Small Heading */}
        <h3 className="text-[#DA8700] text-xl font-sansita  tracking-widest ">
          Featured Dishes
        </h3>

        {/* Small Heading */}
        <h3 className="text-[#DA8700] text-lg font-semibold tracking-widest uppercase">
          Featured Dishes
        </h3>

        <h2 className="inline-block text-xl md:text-2xl border-t-2 border-b-2 border-gray-900 px-4 py-1 font-cinzel tracking-[3px] uppercase text-gray-800">
          Explore Menu Options
        </h2>
      </div>
      <div className=" m-10 min-h-screen">
        {/* CATEGORY BAR */}
        <div className=" shadow-sm sticky top-0 z-20">
          <div className="flex gap-8 px-6 py-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2 rounded-md text-lg font-cinzel 
              flex items-center justify-center transition-all duration-300 ${
                activeCategory === cat
                  ? "text-[#DA8700] font-semibold"
                  : "text-gray-600 hover:bg-gray-100 "
              }`}
              >
                {cat}

                {/* Smaller Rounded Bottom Border */}
                {activeCategory === cat && (
                  <span
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 
                     h-1 w-2/3 bg-[#DA8700] rounded-full"
                  ></span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* FOOD GRID */}
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {items.length > 0 ? (
            items.map((item) => (
              <div key={item.id} className="group">
                {/* IMAGE */}
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* CONTENT */}
                <div className="mt-4">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl md:text-xl font-semibold  text-[#DA8700] font-serif leading-snug flex-1 min-w-0">
                      {item.name}
                    </h3>

                    {/* Center & Increased Length Line */}
                    <div className="border-b-2 border-gray-600 w-24 sm:w-32 md:w-40"></div>

                    <span className="text-xl md:text-xltext-[#DA8700] whitespace-nowrap">
                      ${item.price}
                    </span>
                  </div>

                  <p className="mt-3 text-gray-800 text-xl font-sansita leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-600 text-lg">
              No items available in this category.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;

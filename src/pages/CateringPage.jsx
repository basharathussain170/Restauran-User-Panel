import { useState, useEffect } from "react";
import bannerLogo from "../image/background_imag.avif";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
const packages = [
  "PLATIUM PACKAGE VEG",
  "INDIAN ASIAL FUSION NON-VEG",
  "DIAMOND PACKAGE MENU",
  "GOLD PACKAGE MENU",
  "SILVER PACKAGE MENU",
];

/* MENUS PER PACKAGE */
const menusByPackage = {
  0: {
    appetizers: [
      "Delhi Ki Aloo Tikki",
      "Veggie Spring Roll",
      "Aloo Bonda",
      "Gobi Pakora",
      "Gobi 65",
      "Hara Bhara Kabab",
      "Tandoori Malai Soya Chap",
      "Chat Papadi",
      "Mix Veg Pakora",
      "Gobi Manchurian",
      "Vegetables Samosa",
      "Medu Vada",
      "Dhai Ke Kabab",
    ],
    soup: [
      "Paneer Pakora",
      "Panchpuran Paneer Tikka",
      "Malai Paneer Tikka",
      "Lemongrass Paneer Tikka",
      "Chili Paneer",
    ],
    main: [
      "Dal Makhani",
      "Dal Panchratan",
      "Dal Amritsari",
      "Tomato Dal",
      "Green Moong Dal",
      "Chana Pindi",
    ],
    desserts: [
      "Saffron Kheer",
      "Lychee Halwa",
      "Hot Gulab Jamun",
      "Elachi Ras Malai",
      "Carrot Halwa With Dry Fruits",
    ],
  },

  1: {
    appetizers: [
      "Greek Salad with olive and feta cheese",
      "Egg spring rolls",
      "Tomato and Mozzarella Salad",
      "Tuna and green Beans Salad with herbs lemon dressing",
      "Chef Special Garden delight",
      "Potato Salad with parsley",
      "Turkey Salad with Walnut",
    ],
    soup: [
      "Clam Chowder Soup",
      "Cream of Mushroom Soup",
      "Tomato Basil Soup",
      "Lentil Soup",
      "Cream of vegetables Soup",
      "Herbs chicken Soup",
      "Hot and Sour Chinese Soup",
    ],
    main: [
      "Grilled Chicken with pesto and cheese",
      "Mac and cheese",
      "Marinated fish with coconut gravy",
      "Home style Chicken Curry",
      "Vegetables Chow Mein or Chinese Fried Rice",
      "Wok Fried Vegetables",
    ],
    desserts: ["Assorted Fresh Fruits cut", "Chocolate brownies"],
  },

  /* DIAMOND PACKAGE */
  2: {
    appetizers: [
      "Avocado Jhal Muri",
      "Chaat Papdi",
      "Mix Veg Pakora",
      "Gobi Pakora",
      "Gobi 65",
      "Gobi Manchurian",
      "Delhi Ki Aloo Tikki",
      "Hara Bhara Kabab",
      "Basil Cheese Ki Tikki",
      "Veggie Spring Roll",
      "Tandoori Malai Soya Chap",
      "Potato & Pea Samosa",
      "Aloo Bonda",
    ],
    soup: [
      "Tandoori Chicken",
      "Mint Murgh Tikka",
      "Saffron Chicken Tikka",
      "Tandoori Malai Chicken Tikka",
      "Achari Chicken Tikka",
      "Fish Tikka",
      "Reshmi Seekh Kabab",
      "Fish Pakora",
      "Bhuna Ghost (Lamb)",
    ],
    main: [
      "Dal Makhani",
      "Dal Panchratan",
      "Dal Amritsari",
      "Tomato Dal",
      "Green Moong Dal",
      "Chana Pindi",
      "Rajma Ki Dal",
      "Aloo Gobi",
      "Achari Baigan",
      "Jeera Aloo Palak",
      "Phool Makhani Ka Saag",
      "Jeera Aloo",
      "Baingan Ka Bhurta",
      "Kedai Mix Vegetables",
      "Bhendi Amchuri",
      "Malai Kofta",
      "Paneer Peshawari",
      "Shai Paneer",
      "Paneer Butter Masala",
      "Chili Paneer",
      "Matter Paneer",
      "Palak Paneer",
      "Butter Chicken",
      "Chicken Tikka Masala",
      "Classic Chicken Curry",
      "Chicken Korma",
      "Murgh Sunehri",
      "Sag Chicken",
      "Chicken Chettinad",
      "Goat Curry",
    ],
    desserts: [
      "Saffron Rice",
      "Vegetables Biryani",
      "Green Salad",
      "Garlic Naan",
      "Plain Naan",
      "Mix Raita",
      "Saffron Kheer",
      "Lychee Halwa",
      "Hot Gulab Jamun",
      "Elachi Ras Malai",
      "Carrot Halwa",
    ],
  },
};

export default function CateringPage() {
  const [active, setActive] = useState(1);
  const [showModal, setShowModal] = useState(false);

  const [openModal, setOpenModal] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [tempDate, setTempDate] = useState("");

  const [viewDate, setViewDate] = useState(new Date());

  const cateringMenus = menusByPackage[active] || menusByPackage[1];

  const [selected, setSelected] = useState({
    appetizers: [],
    soup: [],
    main: [],
    desserts: [],
  });

  const [warning, setWarning] = useState("");

  useEffect(() => {
    setSelected({
      appetizers: [],
      soup: [],
      main: [],
      desserts: [],
    });
  }, [active]);

  useEffect(() => {
    if (openModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [openModal]);

  const limits = { appetizers: 2, soup: 1, main: 1, };

  const handleSelect = (section, item) => {
    const current = selected[section];

    if (current.includes(item)) {
      setSelected({
        ...selected,
        [section]: current.filter((i) => i !== item),
      });
      return;
    }

    if (current.length >= limits[section]) {
      setWarning(`You can select only ${limits[section]} items in ${section}`);
      setTimeout(() => setWarning(""), 2000);
      return;
    }

    setSelected({
      ...selected,
      [section]: [...current, item],
    });
  };

  const Card = ({ text, sectionKey }) => {
    const isActive = selected[sectionKey].includes(text);

    return (
      <div
        onClick={() => handleSelect(sectionKey, text)}
        className={`font-cinzel cursor-pointer font-bold rounded-xl
          px-3 min-[380px]:px-4 py-3
          text-[13.5px] min-[380px]:text-[14px] md:text-[16px]
          leading-snug tracking-wide
          transition-all duration-200 ${
            isActive
              ? "bg-[#DA8700] text-white shadow-[0_2px_12px_rgba(0,0,0,0.15)]"
              : "text-gray-700 shadow-[0_2px_10px_rgba(0,0,0,0.12)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.18)]"
          }`}
      >
        {text}
      </div>
    );
  };

  const Section = ({ title, note, items, sectionKey }) => (
    <div className="mt-8 min-[380px]:mt-10 md:mt-12">
      {/* HEADING */}
      <h2 className="font-cinzel text-[18px] font-bold  text-gray-800">
        {title}
      </h2>

      {/* NOTE */}
      {note && (
        <p className="font-sansita text-[#DA8700] italic text-[16px] ">
          {note}
        </p>
      )}

      {/* CARDS GRID */}
      <div className="grid gap-4 mt-6 grid-cols-1 min-[380px]:grid-cols-2 min-[690px]:grid-cols-3 xl:grid-cols-4">
        {items.map((item, i) => (
          <Card key={i} text={item} sectionKey={sectionKey} />
        ))}
      </div>
    </div>
  );

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const formatDate = (dateObj) => {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`; // ✅ FINAL FORMAT
  };

  return (
    <section className="max-w-7xl lg:mt-10 mx-auto px-4 md:px-8 py-6">
      {/* PACKAGE TABS */}
      <div className="w-full overflow-x-auto border-b pb-3 scrollbar-hide">
        <div className="flex flex-nowrap justify-center whitespace-nowrap gap-6 text-sm md:text-base min-w-max mx-auto mt-6">
          {packages.map((pkg, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`pb-2 px-3 py-1  font-cinzel text-lg font-bold flex-shrink-0 transition ${
                active === i
                  ? "text-[#DA8700] border-b-2 border-[#a10f18]"
                  : "text-black hover:bg-gray-100"
              }`}
            >
              {pkg}
            </button>
          ))}
        </div>
      </div>

      {/* HERO BANNER */}
          <div
  className="relative mt-6 rounded-2xl overflow-hidden 
             h-[200px] sm:h-[240px] md:h-[280px] lg:h-[320px]
             bg-center bg-cover flex items-center justify-center text-center
             px-4 sm:px-6 w-full"
  style={{ backgroundImage: `url(${bannerLogo})` }}
>
  {/* overlay */}
  <div className="absolute inset-0 bg-black/40"></div>

  <div className="relative z-10 w-full max-w-5xl mx-auto">
    {/* TITLE */}
    <h1 className="text-[#DA8700] font-extrabold tracking-widest 
                   text-2xl sm:text-3xl md:text-5xl 
                   flex items-center justify-center gap-2">
      THE SEC
      <span className="inline-block bg-red-500 rounded-full w-[0.8em] h-[0.8em] sm:w-[0.9em] sm:h-[0.9em]"></span>
      ND WIFE
    </h1>

    {/* TAGLINE */}
    <p className="text-red-400 italic mt-1 text-xs sm:text-sm md:text-base">
      its not what you think 😉
    </p>

    {/* BADGE */}
    <span className="inline-block mt-3 bg-[#DA8700] text-red-900 font-bold 
                     tracking-[2px] sm:tracking-[3px]
                     text-[10px] sm:text-xs md:text-sm 
                     px-3 sm:px-4 py-1 rounded-md">
      AUTHENTIC INDIAN FOOD
    </span>

    {/* DESCRIPTION */}
    <p className="text-white mt-4 sm:mt-5 
                  text-xs sm:text-sm md:text-base 
                  leading-relaxed sm:leading-7
                  max-w-3xl lg:max-w-4xl mx-auto px-2">
      Delicious, homemade Indian and Asian catering for your next event! 
      The Second Wife brings the authentic taste of home-cooked meals right to you. 
      Enjoy a wide array of classic Indian dishes and popular Asian favorites, 
      all prepared fresh with quality ingredients. Perfect for any occasion where 
      you crave comforting and flavorful food made with care.
    </p>
  </div>
</div>

      {warning && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-800 text-white px-6 py-3 rounded-xl shadow-lg z-50">
          {warning}
        </div>
      )}

      <Section
        title="APPETIZERS VEGG"
        note="Please select any 2 items"
        items={cateringMenus.appetizers}
        sectionKey="appetizers"
      />

      <hr className="my-10" />

      <Section
        title="SOUP"
        note="Please select any 1 items"
        items={cateringMenus.soup}
        sectionKey="soup"
      />

      <hr className="my-10" />

      <Section
        title="MAIN COURSE"
        note="Please select any 1 items"
        items={cateringMenus.main}
        sectionKey="main"
      />

      <hr className="my-10" />

      <Section
        title="DESSERTS"
        items={cateringMenus.desserts}
        sectionKey="desserts"
      />

      {/* ORDER BUTTON */}
      <button
        onClick={() => setShowModal(true)}
        className="w-full mt-14 bg-[#DA8700] text-white py-2 rounded-xl text-lg font-semibold transition font-cinzel"
      >
        Order Now
      </button>
      {/* MAIN FORM MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl p-6 relative">
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-4 text-gray-500 text-xl"
            >
              ✕
            </button>

            <h2 className="text-center text-2xl font-semibold mb-1">
              LET'S TALK!
            </h2>

            <p className="text-center text-lg text-black mb-4">
              Get in touch using the enquiry form or contact details below
            </p>

            <form className="space-y-3">
              <input
                placeholder="Enter full name"
                className="w-full border rounded-lg p-2 bg-gray-100 text-black placeholder:text-black"
              />

              <input
                placeholder="Enter email address"
                className="w-full border rounded-lg p-2 bg-gray-100 text-black placeholder:text-black"
              />

              <input
                placeholder="Enter phone number"
                className="w-full border rounded-lg p-2 bg-gray-100 text-black placeholder:text-black"
              />

              {/* DATE + PERSONS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* ⭐ CUSTOM DATE INPUT */}
                <input
                  readOnly
                  value={selectedDate}
                  placeholder="Select date"
                  onClick={() => {
                    setOpenModal("date");
                    setTempDate(selectedDate);
                  }}
                  className="border rounded-lg p-2 bg-gray-100 cursor-pointer text-black placeholder:text-black"
                />

                <input
                  placeholder="Enter number of persons"
                  className="border rounded-lg p-2 bg-gray-100 text-black placeholder:text-black"
                />
              </div>

              <div>
                <p className="text-sm mb-1">Notes (Optional)</p>
                <textarea
                  placeholder="Enter note"
                  className="w-full border rounded-lg p-3 bg-gray-100 text-black placeholder:text-black"
                />
              </div>

              <button
                type="button"
                className="w-full bg-[#d09515] text-white py-2 rounded-lg font-semibold"
              >
                SUBMIT
              </button>
            </form>
          </div>
        </div>
      )}
      {/* DATE POPUP */}
      {openModal === "date" && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[1000] px-4">
          <div className="bg-white w-[92%] sm:w-[85%] md:w-[70%] lg:w-[520px] rounded-2xl p-6 md:p-8 relative overflow-hidden">
            {/* Heading */}
            <div className="text-center mb-6">
              <h3 className="font-cinzel text-xl md:text-2xl font-semibold uppercase">
                Select Date
              </h3>
            </div>

            {/* Month Header */}
            <div className="flex items-center justify-between mb-6">
              {/* Left grey month box */}
              <div className="bg-gray-200 px-5 py-3 rounded-md min-w-[240px] font-cinzel text-gray-600 flex items-center gap-2">
                <select
                  value={viewDate.getMonth()}
                  onChange={(e) =>
                    setViewDate(
                      new Date(
                        viewDate.getFullYear(),
                        Number(e.target.value),
                        1,
                      ),
                    )
                  }
                  className="bg-transparent outline-none cursor-pointer"
                >
                  {[
                    "January",
                    "February",
                    "March",
                    "April",
                    "May",
                    "June",
                    "July",
                    "August",
                    "September",
                    "October",
                    "November",
                    "December",
                  ].map((m, i) => (
                    <option key={m} value={i}>
                      {m}
                    </option>
                  ))}
                </select>

                <select
                  value={viewDate.getFullYear()}
                  onChange={(e) =>
                    setViewDate(
                      new Date(Number(e.target.value), viewDate.getMonth(), 1),
                    )
                  }
                  className="bg-transparent outline-none cursor-pointer"
                >
                  {Array.from({ length: 10 }).map((_, i) => {
                    const year = new Date().getFullYear() - 5 + i;
                    return (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* Right arrows */}
              <div className="flex gap-6 text-2xl text-gray-500">
                <button
                  onClick={() =>
                    setViewDate(
                      new Date(
                        viewDate.getFullYear(),
                        viewDate.getMonth() - 1,
                        1,
                      ),
                    )
                  }
                  className="hover:text-black"
                >
                  ‹
                </button>

                <button
                  onClick={() =>
                    setViewDate(
                      new Date(
                        viewDate.getFullYear(),
                        viewDate.getMonth() + 1,
                        1,
                      ),
                    )
                  }
                  className="hover:text-black"
                >
                  ›
                </button>
              </div>
            </div>

            {/* Days name */}
            <div className="grid grid-cols-7 text-center text-gray-600 mb-3 font-cinzel">
              {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>

            {/* Dates grid */}
            <div className="grid grid-cols-7 gap-3 text-center text-gray-700">
              {Array.from({ length: getFirstDayOfMonth(viewDate) }).map(
                (_, i) => (
                  <div key={`empty-${i}`} />
                ),
              )}

              {Array.from({ length: getDaysInMonth(viewDate) }).map((_, i) => {
                const dateObj = new Date(
                  viewDate.getFullYear(),
                  viewDate.getMonth(),
                  i + 1,
                );

                const formatted = formatDate(dateObj);

                return (
                  <button
                    key={i}
                    onClick={() => setTempDate(formatted)}
                    className={`h-10 w-10 mx-auto flex items-center justify-center rounded-full transition
                    ${
                      tempDate === formatted
                        ? "bg-[#DA8700] text-white"
                        : "hover:bg-[#DA8700] hover:text-white text-gray-700"
                    }
                    `}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>

            {/* Buttons */}
            <div className="flex justify-between mt-8">
              <button
                onClick={() => setOpenModal(null)}
                className="bg-gray-200 px-6 py-2 rounded-xl font-cinzel"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  setSelectedDate(tempDate); // ✅ only YYYY-MM-DD
                  setTempDate("");
                  setOpenModal(null);
                }}
                className="bg-[#DA8700] text-white px-6 py-2 rounded-xl font-cinzel"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
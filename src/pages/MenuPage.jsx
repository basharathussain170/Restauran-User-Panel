import React, { useState, useEffect } from "react";
import { getCategory, getCategoryItems } from "../api/user";

const BASE_URL = import.meta.env.VITE_S3_BASE_URL || "https://s3.thedoctorx.cloud/healthyfam";

const Menu = () => {
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [items, setItems] = useState([]);
  const [catsLoading, setCatsLoading] = useState(true);
  const [itemsLoading, setItemsLoading] = useState(false);

  // Categories fetch
  useEffect(() => {
    const fetchCats = async () => {
      try {
        setCatsLoading(true);
        const res = await getCategory();
        const cats = res?.data?.data || [];
        setCategories(cats);
        if (cats.length > 0) setActiveCategory(cats[0]); // pehli category default
      } catch (err) {
        console.log(err);
      } finally {
        setCatsLoading(false);
      }
    };
    fetchCats();
  }, []);

  // Items fetch jab activeCategory change ho
  useEffect(() => {
    if (!activeCategory?._id) return;
    const fetchItems = async () => {
      try {
        setItemsLoading(true);
        const res = await getCategoryItems(activeCategory._id);
        console.log("Items response:", res?.data?.data?.items);
        setItems(res?.data?.data?.items || []);
      } catch (err) {
        console.log(err);
      } finally {
        setItemsLoading(false);
      }
    };
    fetchItems();
  }, [activeCategory]);

  return (
    <div>
      {/* TOP HEADER SECTION */}
      <div className="text-center py-12">
        <h3 className="text-[#DA8700] text-xl font-sansita tracking-widest">
          Featured Dishes
        </h3>
        <h2 className="inline-block text-xl md:text-2xl border-t-2 border-b-2 border-gray-900 px-4 py-1 font-cinzel tracking-[3px] uppercase text-gray-800">
          Explore Menu Options
        </h2>
      </div>

      <div className="m-10 min-h-screen">
        {/* CATEGORY BAR */}
        {catsLoading ? (
          <div className="flex justify-center py-6">
            <div className="w-8 h-8 border-4 border-[#DA8700] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="shadow-sm sticky top-0 z-20 bg-white">
            <div className="flex gap-8 px-6 py-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat._id}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 py-2 rounded-md text-lg font-cinzel flex items-center justify-center transition-all duration-300 ${
                    activeCategory?._id === cat._id
                      ? "text-[#DA8700] font-semibold"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {cat.name}
                  {activeCategory?._id === cat._id && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-2/3 bg-[#DA8700] rounded-full"></span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* FOOD GRID */}
        {itemsLoading ? (
          <div className="flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-[#DA8700] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {items.length > 0 ? (
              items.map((item) => (
                <div key={item._id} className="group">
                  {/* IMAGE */}
                  <div className="overflow-hidden">
                    <img
                      src={item.image ? `${BASE_URL}/${item.image}` : "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"}
                      alt={item.name}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="mt-4">
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-semibold text-[#DA8700] font-serif leading-snug flex-1 min-w-0">
                        {item.name}
                      </h3>
                      <div className="border-b-2 border-gray-600 w-24 sm:w-32 md:w-40"></div>
                      <span className="text-xl text-[#DA8700] whitespace-nowrap">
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
        )}
      </div>
    </div>
  );
};

export default Menu;
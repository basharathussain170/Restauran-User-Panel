import React, { useState, useEffect } from "react";
import { IoArrowBackOutline } from "react-icons/io5";
import { IoArrowForwardOutline } from "react-icons/io5";

const reviews = [
  {
    id: 1,
    name: "John",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "An absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcomingAn absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcoming.",
  },
  {
    id: 2,
    name: "Sarah",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "An absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcomingAn absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcoming",
  },
  {
    id: 3,
    name: "James",
    image: "https://randomuser.me/api/portraits/men/76.jpg",
    text: "An absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcomingAn absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcoming",
  },
  {
    id: 4,
    name: "Emma",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    text: "An absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcomingAn absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcoming",
  },
  {
    id: 1,
    name: "John",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "An absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcomingAn absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcoming.",
  },
  {
    id: 2,
    name: "Sarah",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "An absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcomingAn absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcoming",
  },
  {
    id: 3,
    name: "James",
    image: "https://randomuser.me/api/portraits/men/76.jpg",
    text: "An absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcomingAn absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcoming",
  },
  {
    id: 4,
    name: "Emma",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    text: "An absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcomingAn absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcoming",
  },
];


const Review = () => {
  const [current, setCurrent] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsToShow(1);
      } else {
        setItemsToShow(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Scroll Right
  const next = () => {
    setCurrent((prev) =>
      prev < reviews.length - itemsToShow ? prev + 1 : prev,
    );
  };

  // Scroll Left
  const prev = () => {
    setCurrent((prev) => (prev > 0 ? prev - 1 : prev));
  };

  return (
    <div className="py-16 px-4 text-center bg-gray-100">
      {/* Heading */}
      <p className="text-[#DA8700] font-semibold  text-2xl">
        What our client say
      </p>
      <h2 className="text-2xl font-semibold font-serif mb-10 border-b-2 border-t-2 border-[#DA8700] inline-block pb-2">
        TESTIMONIALS
      </h2>

      <div className="relative max-w-6xl mx-auto overflow-hidden py-4">
        {/* Track */}
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${current * (100 / itemsToShow)}%)`,
          }}
        >
          {reviews.map((review) => (
            <div
              key={review.id}
              className="flex-shrink-0 w-full md:w-1/3 px-2 md:px-4"
            >
              <div className="bg-gray-200 rounded-2xl shadow-xl p-8 text-left min-h-[260px] md:min-h-[300px] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold tracking-wider text-lg">
                        {review.name.toUpperCase()}
                      </h4>
                      <p className="text-yellow-500 text-lg">★★★★★</p>
                    </div>
                  </div>

                  <p className="text-gray-800 text-base leading-relaxed">
                    {review.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Arrows */}
        <button
          onClick={prev}
          className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 bg-[#DA8700] text-white w-12 h-12 rounded-full items-center justify-center shadow-lg"
        >
          <IoArrowBackOutline size={25} />
        </button>

        <button
          onClick={next}
          className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 bg-[#DA8700] text-white w-12 h-12 rounded-full items-center justify-center shadow-lg"
        >
          <IoArrowForwardOutline size={25} />
        </button>
      </div>

      {/* Mobile Buttons */}
      <div className="flex md:hidden justify-center gap-4 mt-8">
        <button
          onClick={prev}
          className="bg-[#DA8700] text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center"
        >
          <IoArrowBackOutline size={25} />
        </button>

        <button
          onClick={next}
          className="bg-[#DA8700] text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center"
        >
          <IoArrowForwardOutline size={25} />
        </button>
      </div>
    </div>
  );
};

export default Review;

import React, { useState, useEffect, useRef } from "react";
import { IoArrowBackOutline } from "react-icons/io5";
import { IoArrowForwardOutline } from "react-icons/io5";
import review_back from "../assets/review/review_back.avif";
import deepak from "../assets/review/deepak.avif";
import james from "../assets/review/james.avif";
import john from "../assets/review/john.avif";
import sarah from "../assets/review/sarah.avif";
import maria from "../assets/review/maria.avif";

const reviews = [
  {
    id: 1,
    name: "John",
    image: john,
    text: "An absolute gem! The food was beyond delicious, the service was top-notch, and the atmosphere was warm and welcoming. Hands down the best dining experience I've had in a long time. Every dish was perfectly prepared and bursting with flavor. We'll difinitely be back!",
  },
  {
    id: 2,
    name: "Sarah",
    image: sarah,
    text: "Perfect spot for a family dinner! The kids loved the menu and the staff went out of their way to accommodate us. We had our family reunion here and couldn't have choosen a better place. Great portions, great prices, and a great time for all ages. Highly recommend!",
  },
  {
    id: 3,
    name: "James",
    image: james,
    text: "Absolutely incredible! This is the most authentic Indian food I've had outside of India. The flavours were bold, fresh, and deeply comforting. Every bite took me back to my travels in India. The spices, the aroma, the care in preparation—this place is the deal!",
  },
  {
    id: 4,
    name: "Maria",
    image: maria,
    text: "The biryani here is hands-down the best I've had in the U.S. Fragrant, perfectly spiced, and beautifully presented. Don't leave without trying the garlic naan and the lamb Rogan josh—absolutely melt-in-your-mouth delicious!",
  },
  {
    id: 5,
    name: "Deepak",
    image: deepak,
    text: "I cam here with friends who'd never had Indian food before—they were blown away. The staff helped us choose dishes based on spice level, and every plate was bursting with flavor. It's now our go-to spot!",
  },
];

const Review = () => {
  const [current, setCurrent] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(3);
  const trackRef = useRef(null);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsToShow(1);
      } else if (window.innerWidth < 1024) {
        setItemsToShow(2);
      } else {
        setItemsToShow(3);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = reviews.length - itemsToShow;

  const next = () => setCurrent((prev) => (prev < maxIndex ? prev + 1 : prev));
  const prev = () => setCurrent((prev) => (prev > 0 ? prev - 1 : prev));

  // Touch support
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const onTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) next();
    else if (diff < -50) prev();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Trackpad / mouse wheel horizontal scroll
  const onWheel = (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      if (e.deltaX > 40) next();
      else if (e.deltaX < -40) prev();
    }
  };

  return (
    <div className="relative py-16 px-4 text-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={review_back}
          alt="background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Heading */}
        <p className="text-[#da8700] font-semibold text-2xl">
          What our client say
        </p>
        <div className="w-52 h-[1px] bg-[#da8700] mx-auto"></div>
        <h2 className="text-xl font-semibold font-serif border-[#DA8700] inline-block pb-1 text-black tracking-wide">
          <span className="text-2xl">T</span>ESTIMONIALS
        </h2>
        <div className="w-52 h-[1px] bg-[#da8700] mx-auto mb-5"></div>

        {/* Slider Wrapper — arrows outside on desktop */}
        <div className="relative max-w-6xl mx-auto flex items-center">
          {/* Left Arrow — desktop */}
          <button
            onClick={prev}
            disabled={current === 0}
            className="hidden lg:flex absolute -left-6 top-1/2 -translate-y-1/2 z-10 bg-[#DA8700] text-white w-12 h-12 rounded-full items-center justify-center shadow-lg transition-all duration-150 active:scale-95 active:brightness-75 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <IoArrowBackOutline size={22} />
          </button>

          {/* Track */}
          <div
            className="overflow-hidden w-full"
            ref={trackRef}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            onWheel={onWheel}
          >
            <div
              className="flex transition-transform duration-500 ease-in-out py-4"
              style={{
                transform: `translateX(-${current * (100 / itemsToShow)}%)`,
              }}
            >
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 px-3"
                  style={{ width: `${100 / itemsToShow}%` }}
                >
                  <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 text-left min-h-[260px] flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <img
                          src={review.image}
                          alt={review.name}
                          className="w-14 h-14 rounded-full object-cover ring-2 ring-[#DA8700]"
                        />
                        <div>
                          <h4 className="font-semibold tracking-wider text-lg text-gray-800">
                            {review.name.toUpperCase()}
                          </h4>
                          <p className="text-yellow-500 text-lg">★★★★★</p>
                        </div>
                      </div>
                      <p className="text-gray-700 text-base leading-relaxed">
                        {review.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Right Arrow — desktop */}
          <button
            onClick={next}
            disabled={current === maxIndex}
            className="hidden lg:flex absolute -right-6 top-1/2 -translate-y-1/2 z-10 bg-[#DA8700] text-white w-12 h-12 rounded-full items-center justify-center shadow-lg transition-all duration-150 active:scale-95 active:brightness-75 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <IoArrowForwardOutline size={22} />
          </button>
        </div>

        {/* Mobile Buttons */}
        <div className="flex lg:hidden justify-center gap-4 mt-10">
          <button
            onClick={prev}
            disabled={current === 0}
            className="bg-[#DA8700] text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-150 active:scale-95 active:brightness-75 disabled:opacity-40"
          >
            <IoArrowBackOutline size={22} />
          </button>
          <button
            onClick={next}
            disabled={current === maxIndex}
            className="bg-[#DA8700] text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-150 active:scale-95 active:brightness-75 disabled:opacity-40"
          >
            <IoArrowForwardOutline size={22} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Review;

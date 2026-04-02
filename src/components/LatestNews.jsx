import React from "react";
import { useNavigate } from "react-router-dom";
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaPinterest } from "react-icons/fa";
import { FaThreads } from "react-icons/fa6";
import restaurant from "../assets/restaurant.jpg";

function LatestNews() {
  const navigate = useNavigate();
  return (
    <section className="relative w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={restaurant}
          alt="blog"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/10 backdrop-blur-lg"></div>
      </div>

      <div className="relative z-10 px-4 sm:px-10 md:px-20 py-8 md:py-16">
        {/* Heading */}
        <div className="text-center mb-8 md:mb-14">
          <p className="text-[#da8700] font-semibold text-lg md:text-2xl">
            News & Updates
          </p>
          <div className="w-40 md:w-64 h-[1px] bg-white mx-auto my-2"></div>
          <h2 className="text-white text-lg md:text-2xl font-cinzel font-bold uppercase tracking-wide">
            Latest News
          </h2>
          <div className="w-40 md:w-64 h-[1px] bg-white mx-auto mt-2"></div>
        </div>

        {/* Content Area */}
        <div className="flex flex-col min-[800px]:flex-row gap-6 min-[800px]:gap-12 items-start">
          {/* Left Image */}
          <div className="w-full min-[800px]:w-[45%] flex-shrink-0">
            <img
              src={restaurant}
              alt="catering"
              className="rounded-xl w-full object-cover max-h-[200px] min-[800px]:max-h-none min-[800px]:min-h-[400px]"
            />
          </div>

          {/* Right Content */}
          <div className="text-white w-full min-[800px]:w-[55%]">
            <h3 className="text-xl min-[800px]:text-2xl md:text-3xl font-serif uppercase leading-snug mb-3 md:mb-6">
              Elevate Your Event with Our Exceptional Catering Services
            </h3>

            <p className="text-gray-200 text-sm min-[800px]:text-base md:text-lg leading-relaxed mb-4 md:mb-8">
              Planning a special event? Whether it's an intimate gathering, a
              grand wedding, a corporate affair, or a festive celebration, one
              thing remains constant—great food makes great memories. At The
              Second Wife, we believe that food is more than just nourishment;
              it's an experience. That's why our catering service is designed to
              not only serve meals but to create moments.
            </p>

            {/* Button + Icons */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 md:gap-6">
              <button
                className="shrink-0 bg-[#DA8700] text-white text-lg font-semibold py-2 px-2.5 md:py-2.5 md:px-3 font-cinzel rounded-xl transition-all duration-150 active:scale-95 active:brightness-75 active:shadow-inner focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 focus-visible:ring-offset-2"
                onClick={() => navigate("/about-us")}
              >
                Read More
              </button>

              <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
                <a
                  href="https://www.facebook.com/thesecondwifeusa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-white transition-all duration-300"
                >
                  <FaFacebookF size={25} />
                </a>
                <a
                  href="https://www.instagram.com/thesecondwifeusa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-white transition-all duration-300"
                >
                  <FaInstagram size={25} />
                </a>
                <a
                  href="https://x.com/thesecondwifee"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-white transition-all duration-300"
                >
                  <BsTwitterX size={25} />
                </a>
                <a
                  href="https://www.threads.com/@thesecondwifeusa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-white transition-all duration-300"
                >
                  <FaThreads size={25} />
                </a>
                <a
                  href="https://www.pinterest.com/thesecondwifeusa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-white transition-all duration-300"
                >
                  <FaPinterest size={25} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LatestNews;

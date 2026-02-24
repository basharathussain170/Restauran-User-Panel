import React from "react";
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaPinterest } from "react-icons/fa";
import { FaThreads } from "react-icons/fa6";

function LatestNews() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop" // same image use karo
          alt="blog"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      </div>

      <div className="relative z-10 px-6 md:px-20 py-16">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-[#e39b19] font-semibold text-xl md:text-2xl">
            From our blog
          </p>

          <div className="w-48 md:w-64 h-[1px] bg-white mx-auto my-2"></div>

          <h2 className="text-white text-xl md:text-2xl font-cinzel font-semibold uppercase tracking-wide">
            Latest News
          </h2>

          <div className="w-48 md:w-64 h-[1px] bg-white mx-auto mt-2"></div>
        </div>

        {/* Content Area */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop"
              alt="catering"
              className="rounded-xl w-full object-cover"
            />
          </div>

          {/* Right Content */}
          <div className="text-white">
            <h3 className="text-2xl md:text-3xl font-serif uppercase leading-snug mb-6">
              Elevate Your Event with Our Exceptional Catering Services
            </h3>

            <p className="text-gray-200 text-lg leading-relaxed mb-8">
              Planning a special event? Whether it’s an intimate gathering, a
              grand wedding, a corporate affair, or a festive celebration, one
              thing remains constant—great food makes great memories. At The
              Second Wife, we believe that food is more than just nourishment;
              it's an experience. That's why our catering service is designed to
              not only serve meals but to create moments.
            </p>

            {/* Button + Icons */}
            <div className="flex items-center justify-start gap-2 sm:gap-4 md:gap-6 mt-5">
              {/* Button */}
              <button className="shrink-0 bg-yellow-500 text-white font-semibold py-2 px-2.5 md:py-2.5 md:px-6 font-cinzel rounded-lg hover:bg-yellow-600 transition">
                Read More
              </button>

              {/* Icons */}
              <div className="flex  items-center gap-2 sm:gap-3 md:gap-4">
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-white transition-all duration-300"
                >
                  <FaFacebookF size={25} />
                </a>

                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-white transition-all duration-300"
                >
                  <FaInstagram size={25} />
                </a>

                <a
                  href="https://www.threads.net/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-white transition-all duration-300"
                >
                  <FaThreads size={25} />
                </a>

                <a
                  href="https://twitter.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-white transition-all duration-300"
                >
                  <BsTwitterX size={25} />
                </a>

                <a
                  href="https://www.pinterest.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-white transition-all duration-300"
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

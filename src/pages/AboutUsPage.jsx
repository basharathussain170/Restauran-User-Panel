import aboutSvg from "../assets/about_us.svg";
import aboutFood from "../assets/about-food.jpeg";
import { FaFacebookF, FaInstagram, FaPinterestP } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiThreads } from "react-icons/si";
import FeaturesSection from "../components/FeaturesSection";

export default function AboutUs() {
  return (
    <div className="w-full bg-white">

      {/* ================= SECTION 1 ================= */}
      <section className="py-12 sm:py-16 md:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 
                        grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="w-full md:max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 md:w-12 h-[2px] bg-[#d88c18]" />
              <p className="text-[#d88c18] uppercase tracking-widest text-[11px] md:text-sm">
                About Us
              </p>
            </div>

            <h2 className="text-lg sm:text-2xl md:text-4xl font-semibold leading-snug mb-3">
              Welcome to The Second Wife
            </h2>

            <h3 className="text-sm md:text-lg font-medium mb-4">
              She Ate in Peace—Because the Second Wife Cooked in Style!
            </h3>

            <p className="text-gray-700 mb-4 text-[13px] md:text-base">
              She deserves more than just a break—she deserves flavor crafted with care.
              At The Second Wife, every dish is a love letter from our kitchen to your table.
            </p>

            <p className="text-gray-700 mb-8 text-[13px] md:text-base">
              At The Second Wife, we believe that great food brings people together.
            </p>

            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 md:w-12 h-[2px] bg-[#d88c18]" />
              <p className="text-[#d88c18] uppercase tracking-widest text-[11px] md:text-sm">
                Our Promise
              </p>
            </div>

            <ul className="space-y-2 font-semibold text-[13px] md:text-base">
              <li>• Fresh Ingredients. Bold Flavors</li>
              <li>• Warm, Welcoming Ambiance</li>
              <li>• Passionate Service from Our Family to Yours</li>
            </ul>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center md:justify-end">
            <div className="relative 
                            w-[260px] h-[200px]
                            sm:w-[360px] sm:h-[260px]
                            md:w-[420px] md:h-[300px]
                            lg:w-[620px] lg:h-[420px]">
              <img
                src={aboutSvg}
                alt="about"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/*  VISIBLE DASHED LINE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="border-t-2 border-dashed border-gray-400 opacity-70"></div>
      </div>

      {/* ================= SECTION 2 ================= */}
      <section className="py-12 sm:py-16 md:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 
                        grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">

          {/* LEFT IMAGE */}
          <div className="flex justify-center md:justify-start">
            <div className="relative 
                            sm:w-[360px] sm:h-[260px]
                            md:w-[420px] md:h-[300px]
                            lg:w-[690px] lg:h-[360px] overflow-hidden">
              <img
                src={aboutFood}
                alt="food"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full md:max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 md:w-12 h-[2px] bg-[#d88c18]" />
              <p className="text-[#d88c18] uppercase tracking-widest text-[11px] md:text-sm">
                About Us
              </p>
            </div>

            <h2 className="text-xl sm:text-xl md:text-2xl font-semibold mb-4">
              Experience the perfect blend of taste,
              ambiance, and hospitality.
            </h2>

            <p className="text-gray-700 mb-6 text-[13px] md:text-base">
              At our restaurant, we take pride in offering deliciously crafted dishes made
              with the freshest ingredients in a warm and welcoming environment.
            </p>

            <div className="flex items-center gap-6 flex-wrap">
              <button className="bg-[#d88c18] text-white px-6 py-3 rounded-md font-medium hover:bg-[#b87412] transition">
                Read More
              </button>

              <div className="flex items-center gap-5 text-lg">
                <FaFacebookF className="cursor-pointer hover:text-[#d88c18]" />
                <FaInstagram className="cursor-pointer hover:text-[#d88c18]" />
                <FaXTwitter className="cursor-pointer hover:text-[#d88c18]" />
                <SiThreads className="cursor-pointer hover:text-[#d88c18]" />
                <FaPinterestP className="cursor-pointer hover:text-[#d88c18]" />
              </div>
            </div>
          </div>

        </div>
      </section>
     <FeaturesSection/>
    </div>
  );
}
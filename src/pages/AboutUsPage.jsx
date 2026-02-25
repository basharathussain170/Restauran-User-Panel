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
      <section className="py-2 sm:py-1 md:py-48 md:px-28 overflow-hidden">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 
                        grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center"
        >
          {/* LEFT CONTENT */}
          <div className="w-full md:max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 md:w-12 h-[2px] bg-[#DA8700]" />
              <p className="text-[#DA8700] font-cinzel uppercase font-semibold tracking-wider text-[14px] md:text-[16px]">
                About Us
              </p>
            </div>

            <h2 className="text-2xl font-bold font-cinzel leading-snug ">
              WELCOME TO THE SECOND WIFE
            </h2>
            <h3 className="text-lg font-bold text-black mb-4">
              SHE ATE IN PLACE-BECAUSE THE SECOND WIFE COOKED IN STYLE
            </h3>

            <p className="text-black mb-2 text-[16px] md:text-[18px]">
              She deserves more than just a break—she deserves flavor crafted
              with care. At The Second Wife, every dish is a love letter from
              our kitchen to your table. Let her sit back, savor, and be truly
              served — because the second wife cherishes and honors her
              devotion, resilience and wisdom.
            </p>

            <p className="text-black mb-4 text-[16px] md:text-[18px]">
              At The Second Wife, we believe that great food brings people
              together. Nestled in the heart of [City or Neighborhood], our
              restaurant is more than just a place to dine—it's a place to
              create memories, celebrate moments, and savor flavors that linger
              long after your meal.
            </p>

            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 md:w-12 h-[2px] bg-[#DA8700]" />
              <p className="text-[#DA8700] font-cinzel uppercase font-semibold tracking-wider text-[14px] md:text-[16px]">
                Our Promise
              </p>
            </div>

            <ul className=" font-semibold text-[18px] md:text-[20px]">
              <li>• Fresh Ingredients. Bold Flavors</li>
              <li>• Warm, Welcoming Ambiance</li>
              <li>• Passionate Service from Our Family to Yours</li>
            </ul>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center md:justify-end">
            <div
              className="relative 
                            w-[290px] h-[220px]
                            sm:w-[380px] sm:h-[280px]
                            md:w-[450px] md:h-[340px]
                            lg:w-[650px] lg:h-[450px]"
            >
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
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 
                        grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center"
        >
          {/* LEFT IMAGE */}
          <div className="flex justify-center  md:justify-start">
            <div
              className="relative 
                            sm:w-[630px] sm:h-[260px]
                            md:w-[520px] md:h-[300px]
                            lg:w-[790px] lg:h-[360px] overflow-hidden"
            >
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
              <span className="w-10 md:w-12 h-[2px] bg-[#DA8700]" />
              <p className="text-[#DA8700] font-cinzel uppercase font-semibold tracking-wider text-[14px] md:text-[16px]">
                About Us
              </p>
            </div>

            <h2 className="text-2xl font-bold font-cinzel leading-snug">
              EXPERIENCE THE PERFECT BLEND OF TASTE, AMBIANCE, AND HOSPITALITY
            </h2>

            <p className="text-gray-700 mb-6 text-[16px] md:text-base">
              At our restaurant, we take pride in offering deliciously crafted
              dishes made with the freshest ingredients, all served in a warm
              and welcoming environment. Whether you're joining us for a casual
              meal, a special occasion, or just a relaxing evening out, we’re
              here to make it unforgettable. Come savor the flavors and let us
              treat you to an exceptional dining experience.
            </p>

            <div className="flex items-center gap-6 flex-nowrap">
              <button className="bg-[#DA8700] text-white p-2 text-[14px] md:text-[16px] rounded-md font-cinzel font-bold  hover:bg-[#b87412] transition">
                Read More
              </button>

              <div className="flex items-center gap-1 md:gap-5 text-lg">
                <div className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#DA8700] cursor-pointer transition">
                  <FaFacebookF size={25} />
                </div>

                <div className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#DA8700] cursor-pointer transition">
                  <FaInstagram size={25}  />
                </div>

                <div className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#DA8700] cursor-pointer transition">
                  <FaXTwitter size={25}  />
                </div>

                <div className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#DA8700] cursor-pointer transition">
                  <SiThreads size={25}  />
                </div>

                <div className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#DA8700] cursor-pointer transition">
                  <FaPinterestP size={25} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FeaturesSection />
    </div>
  );
}

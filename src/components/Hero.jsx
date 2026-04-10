import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IMAGES } from "../config";
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaPinterest } from "react-icons/fa";
import { FaThreads } from "react-icons/fa6";
import { RxCross1 } from "react-icons/rx";
import heroBackground from "../assets/background.png";
import aboutImg from "../assets/aboutImg.jpeg"
import popup from "../assets/popup.jpg"
const BASE_URL = import.meta.env.VITE_S3_BASE_URL;
import { useHome } from "../contexts/HomeContext";

function Hero() {
  const heroImg = IMAGES?.hero;
  const fallbackImg = heroBackground;
  const [showPromoPopup, setShowPromoPopup] = useState(true);
  const navigate = useNavigate();

  const { homeData } = useHome();
  console.log("homeData in Hero:", homeData?.hero); // Debugging log

  return (
    <div className="-mt-2 overflow-hidden">
      <div className="relative min-h-screen pt-2 sm:pt-4 md:pt-6 overflow-hidden px-4 sm:px-6 md:px-10">
        {/* Background */}
        <div className="absolute inset-0 -z-10">
          <img
           src={heroImg || heroBackground}
            alt="Hero background"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = fallbackImg;
            }}
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {showPromoPopup && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center px-4 bg-black/40">
            <div className="relative w-full max-w-[780px] min-h-[300px] sm:min-h-[350px] lg:h-[300px]  rounded-2xl bg-white shadow-2xl overflow-hidden flex flex-col sm:flex-row mt-28">
              
              {/* Close button */}
              <button
                aria-label="Close promotion popup"
                onClick={() => setShowPromoPopup(false)}
                className="absolute right-3 top-3 z-10 h-8 w-8 rounded-full  text-black bg-white hover:bg-gray-200 flex items-center justify-center transition "
              >
                <RxCross1 fontSize={18} className="stroke-[0.5]"/>
              </button>

              {/* Image */}
              <div className="w-full sm:w-[45%] flex-shrink-0">
                <img
                  src={popup}
                  alt="Lunch buffet"
                  className="w-full h-48 sm:h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center px-6 py-8 sm:px-8">
                <p className="font-cinzel text-[#b33d44] text-sm tracking-wide mb-2 font-medium">
                  Special Promotion
                </p>
                <h3 className="font-cinzel font-bold text-xl sm:text-2xl tracking-wide text-black mb-3">
                  7 Days of Lunch Buffet!
                </h3>
                <p className="font-cinzel text-black text-sm sm:text-base leading-relaxed mb-6">
                  Enjoy our Lunch Buffet (11:00 AM – 3:00 PM)
                  <br />& À la Carte Dining (4:30 PM – 9:30 PM)
                </p>
                <button
                  onClick={() => setShowPromoPopup(false)}
                  className="w-full rounded-lg bg-[#e40a19] hover:bg-[#dc2626] py-3 text-base font-semibold text-white tracking-normal font-cinzel"
                >
                  Order Now
                </button>
              </div>

            </div>
          </div>
        )}

        <div className="flex flex-col justify-center items-center text-center px-4 mt-16">
          {/* WELCOME */}
          <div>
            <h2 className="font-cinzel  tracking-wide text-lg sm:text-xl md:text-2xl lg:text-[2.5rem] font-bold text-green-400 md:mb-4">
              <span className="text-[1.2em] leading-none">W</span>
              ELCOME
            </h2>
          </div>

          {/* TO */}
          <div>
            <h2 className="font-cinzel text-lg sm:text-xl md:text-2xl lg:text-[2.5rem] font-bold text-green-400 md:mb-4 tracking-wide">
              TO
            </h2>
          </div>

          {/* THE SECOND WIFE */}
          <h2 className="font-cinzel text-lg sm:text-xl md:text-2xl lg:text-[2.5rem] font-bold text-green-400 mb-2 md:mb-4 tracking-wide">
            <span className="text-[1.2em] leading-none">T</span>
            HE <span className="text-[1.2em] leading-none">S</span>ECOND{" "}
            <span className="text-[1.2em] leading-none">W</span>IFE
          </h2>
        </div>

        <div>
          <div className="w-full max-w-[730px] h-px bg-white my-2 mx-auto md:mt-1" />
        </div>

        {/* Tagline */}
        <div className="flex flex-col justify-center items-center text-center px-2 gap-3 ">
          {/* line 1 */}
          <p
            className="font-cinzel font-bold text-white tracking-wide
                         text-base sm:text-lg md:text-2xl lg:text-[2.5rem] mt-2"
          >
            <span className="text-[1.1em] leading-none">S</span>HE{" "}
            <span className="text-[1.1em] leading-none">A</span>TE IN{" "}
            <span className="text-[1.1em] leading-none">P</span>EACE —{" "}
            <span className="text-[1.1em] leading-none">B</span>ECAUSE
          </p>

          {/* line 2 + responsive break */}
          <p
            className="font-cinzel font-bold text-white tracking-wide mt-2
                         text-base sm:text-lg md:text-2xl lg:text-[2.5rem]"
          >
            THE <span className="text-[1.1em] leading-none">S</span>ECOND{" "}
            <span className="text-[1.1em] leading-none">W</span>IFE{" "}
            <span className="text-[1.1em] leading-none">C</span>OOKED IN
            {/* small screens → same line | md+ → break */}
            <span className="hidden md:block" />
            {/* STYLE line */}
            <span className="block text-center mt-4">
              <span className="text-[1.1em] leading-none ">S</span>
              TYLE!
            </span>
          </p>
        </div>

        <div>
          <div className="w-full max-w-[730px] h-px bg-white my-2 mx-auto md:mt-6" />
        </div>

        <div className="mb-10">
          <p className="text-white md:text-2xl pt-2 text-center">
            She deserves more than just a break—she deserves flavor crafted with
            care. At The Second Wife, every dish is a love letter from our
            kitchen to your table. Let her sit back, savor, and be truly served
            — because the second wife cherish and honors her devotion,
            resilience and wisdom.{" "}
          </p>
        </div>
      </div>

      <div className="w-full bg-[#ff9d00] flex flex-col items-center justify-center py-5 px-4 text-center">
        <div className="flex flex-col items-center justify-center">
          <p className="text-white font-bold flex justify-center items-center mt-4 text-lg sm:text-xl md:text-2xl font-cinzel">
            7 DAYS OF LUNCH BUFFET!
          </p>
        </div>

        <div className="flex flex-col items-center justify-center">
          <p className="font-cinzel text-white mt-3 text-base sm:text-lg md:text-md tracking-wider">
            ENJOY OUR LUNCH BUFFET (11:00AM - 3PM)
          </p>
          <p className="font-cinzel text-white text-base sm:text-lg md:text-md tracking-wider">
            & Á LA CARTE DINING (4:30PM - 9:30PM)
          </p>
        </div>

        <div className="mb-2">
          <button className="bg-white text-[#ffbb00] font-cinzel font-semibold py-3 px-4 sm:px-6 rounded-full mt-5 text-sm sm:text-base " onClick={()=>navigate("/menu")}>
            Order Now
          </button>
        </div>
      </div>

      <div className="w-full bg-white py-12 px-4 sm:px-6 md:px-12 lg:px-20 mt-10 shadow-lg overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-10">
          
          {/* Image */}
          <div className="w-full md:w-1/2 flex justify-center">
            <img
              src={aboutImg}
              alt="Delicious Dish"
              className="w-full max-w-[520px] h-[200px] sm:h-[260px] md:h-[320px] lg:h-[380px] xl:h-[420px] object-cover shadow-md min-w-0"
            />
          </div>

          {/* Content */}
          <div className="w-full md:w-1/2 text-left px-2 sm:px-0">
            {/* About label with line */}
            <p className="text-[#da8700] font-cinzel tracking-widest text-sm sm:text-base mb-10 flex items-center gap-3">
              <span className="w-10 h-[3px] bg-[#da8700]"></span>
              ABOUT US
            </p>

            {/* Heading */}
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
              Experience the Perfect Blend of Taste, Ambiance, and Hospitality.
            </h2>

            {/* Paragraph */}
            <p className="text-black mb-6 text-sm sm:text-base leading-relaxed max-w-xl">
              At our restaurant, we take pride in offering deliciously crafted dishes made with the freshest ingredients, all served in a warm and welcoming environment. Whether you're joining us for a casual meal, a special occasion, or just a relaxing evening out, we’re here to make it unforgettable. Come savor the flavors and let us treat you to an exceptional dining experience.
            </p>

            <div className="flex items-center justify-start gap-2 sm:gap-4 md:gap-6 mt-5">
              {/* Button */}
              <button
                className="shrink-0 bg-[#DA8700] text-white text-lg font-semibold py-2 px-2.5 md:py-2.5 md:px-3 font-cinzel rounded-xl transition-all duration-150 active:scale-95 active:brightness-75 active:shadow-inner focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 focus-visible:ring-offset-2"
                onClick={() => navigate("/about-us")}
              >
                Read More
              </button>

              {/* Icons */}
              <div className="flex  items-center gap-2 sm:gap-3 md:gap-4">
                <a
                  href="https://www.facebook.com/thesecondwifeusa"
                  target="_blank"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-black  transition-all duration-300"
                >
                  <FaFacebookF size={25} />
                </a>

                <a
                  href="https://www.instagram.com/thesecondwifeusa/"
                  target="_blank"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-black transition-all duration-300"
                >
                  <FaInstagram size={25} />
                </a>

                <a
                  href="https://x.com/thesecondwifee"
                  target="_blank"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-black  transition-all duration-300"
                >
                  <BsTwitterX size={25} />
                </a>

                <a
                  href="https://www.threads.com/@thesecondwifeusa"
                  target="_blank"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-black  transition-all duration-300"
                >
                  <FaThreads size={25} />
                </a>

                <a
                  href="https://www.pinterest.com/thesecondwifeusa/"
                  target="_blank"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-black  transition-all duration-300"
                >
                  <FaPinterest size={25} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;


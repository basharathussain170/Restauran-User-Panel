import { IMAGES } from "../config";
import { FaUtensils } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FaPinterest } from "react-icons/fa";
import { FaThreads } from "react-icons/fa6";
function Hero() {
  const heroImg = IMAGES?.hero;
  const fallbackImg =
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop";

  return (
    <div>
      <div className="relative min-h-screen pt-24 md:pt-32 overflow-hidden px-10">
        {/* Background */}
        <div className="absolute inset-0 -z-10">
          <img
            src={
              heroImg ||
              "https://api.secondwifebites.com/api/uploads/6883454cce644-prawns.png"
            }
            alt="Hero background"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = fallbackImg;
            }}
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="flex flex-col justify-center items-center text-center px-4">
          {/* WELCOME */}
          <div>
            <h2 className="font-cinzel tracking-wide text-lg sm:text-xl md:text-2xl lg:text-[2.55rem] font-bold text-green-400 md:mb-4">
              <span className="text-[1.2em] leading-none">W</span>
              ELCOME
            </h2>
          </div>

          {/* TO */}
          <div>
            <h2 className="font-cinzel text-lg sm:text-xl md:text-2xl lg:text-[2.55rem] font-bold text-green-400 md:mb-4 tracking-wide">
              TO
            </h2>
          </div>

          {/* THE SECOND WIFE */}
          <h2 className="font-cinzel text-lg sm:text-xl md:text-2xl lg:text-[2.55rem] font-bold text-green-400 mb-2 md:mb-4 tracking-wide">
            <span className="text-[1.2em] leading-none">T</span>
            HE <span className="text-[1.2em] leading-none">S</span>ECOND{" "}
            <span className="text-[1.2em] leading-none">W</span>IFE
          </h2>
        </div>

        <div>
          <div className="w-full max-w-[730px] h-px bg-white my-2 mx-auto md:mt-6" />
        </div>

        {/* Tagline */}
        <div className="flex flex-col justify-center items-center text-center px-2 gap-3 ">
          {/* line 1 */}
          <p
            className="font-cinzel font-bold text-white tracking-wide
                         text-base sm:text-lg md:text-2xl lg:text-[2.25rem] mt-2"
          >
            <span className="text-[1.1em] leading-none">S</span>HE{" "}
            <span className="text-[1.1em] leading-none">A</span>TE IN{" "}
            <span className="text-[1.1em] leading-none">P</span>EACE —{" "}
            <span className="text-[1.1em] leading-none">B</span>ECAUSE
          </p>

          {/* line 2 + responsive break */}
          <p
            className="font-cinzel font-bold text-white tracking-wide mt-1
                         text-base sm:text-lg md:text-2xl lg:text-[2.25rem]"
          >
            THE <span className="text-[1.1em] leading-none">S</span>ECOND{" "}
            <span className="text-[1.1em] leading-none">W</span>IFE{" "}
            <span className="text-[1.1em] leading-none">C</span>OOKED IN
            {/* small screens → same line | md+ → break */}
            <span className="hidden md:block" />
            {/* STYLE line */}
            <span className="block text-center mt-3">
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

      <div className="w-full bg-[#DA8700] flex flex-col items-center justify-center py-5 px-4 text-center">
        <div className="flex flex-col items-center justify-center">
          <p className="font-cinzel text-white font-semibold flex justify-center items-center mt-4 text-base sm:text-lg md:text-xl">
            <FaUtensils size={18} className="mr-2 sm:mr-4" />7 DAYS OF FLAVOURS!
          </p>
        </div>

        <div className="flex flex-col items-center justify-center">
          <p className="font-cinzel text-white font-semibold mt-3 text-base sm:text-lg md:text-xl">
            ENJOY OUR LUNCH BUFFET (11:30AM - 3PM)
          </p>
          <p className="font-cinzel text-white font-semibold text-base sm:text-lg md:text-xl">
            & A LA CARTE DINING (4:30PM - 9:30PM)
          </p>
        </div>

        <div className="mb-2">
          <button className="bg-white text-orange-600 font-cinzel font-bold py-2 px-6 sm:px-8 rounded-full mt-5 hover:bg-gray-200 transition text-sm sm:text-base">
            Order Now
          </button>
        </div>
      </div>

      <div className="w-full bg-white py-12 px-4 md:px-12 lg:px-20 mt-10 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          {/* Image */}
          {/* Image */}
          <div className="w-full md:w-1/2 flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800"
              alt="Delicious Dish"
              className="
                w-full
                max-w-[520px]
                h-[220px]
                sm:h-[260px]
                md:h-[320px]
                lg:h-[380px]
                xl:h-[420px]
                object-cover
                shadow-md
              "
            />
          </div>

          {/* Content */}
          <div className="w-full md:w-1/2 text-left px-2 sm:px-0">
            {/* About label with line */}
            <p className="text-orange-600 font-cinzel tracking-widest text-sm sm:text-base mb-3 flex items-center gap-3">
              <span className="w-10 h-[2px] bg-orange-600"></span>
              ABOUT US
            </p>

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              Experience the Perfect Blend of Taste, Ambiance, and Hospitality.
            </h2>

            {/* Paragraph */}
            <p className="text-gray-600 mb-6 text-sm sm:text-base leading-relaxed max-w-xl">
              At our restaurant, we take pride in offering deliciously crafted
              dishes made with the freshest ingredients, all served in a warm
              and welcoming environment. Whether you're joining us for a casual
              meal, a special occasion, or just a relaxing evening out, we're
              here to make it unforgettable.
            </p>

            <div className="flex items-center justify-start gap-2 sm:gap-4 md:gap-6 mt-5">
              {/* Button */}
              <button className="shrink-0 bg-yellow-500 text-white font-semibold py-2 px-2.5 md:py-2.5 md:px-6 font-cinzel rounded-lg hover:bg-yellow-600 transition">
                Read More
              </button>

              {/* Icons */}
              <div className="flex  items-center gap-2 sm:gap-3 md:gap-4">
                <a
                  href="#"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-orange-600 text-black  transition-all duration-300"
                >
                  <FaFacebookF size={25} />
                </a>

                <a
                  href="#"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-orange-600 text-black transition-all duration-300"
                >
                  <FaInstagram size={25} />
                </a>

                <a
                  href="#"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-orange-600 text-black  transition-all duration-300"
                >
                  <FaThreads size={25} />
                </a>

                <a
                  href="#"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-orange-600 text-black  transition-all duration-300"
                >
                  <BsTwitterX size={25} />
                </a>

                <a
                  href="#"
                  className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-orange-600 text-black  transition-all duration-300"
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

// import { IMAGES } from "../config";

// function Hero() {
//   const heroImg = IMAGES.hero;
//   const fallbackImg =
//     "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop";

//   return (
//     <section
//       className="relative min-h-screen flex items-center justify-center"
//       id="home"
//     >
//       {/* Background */}
//       <div className="absolute inset-0">
//         <img
//           // src={heroImg}
//           src="https://api.secondwifebites.com/api/uploads/6883454cce644-prawns.png"
//           alt=""
//           className="w-full h-full object-cover blur-[3px]"
//           onError={(e) => {
//             e.target.src = fallbackImg;
//           }}
//         />
//         <div className="absolute inset-0 bg-black/50" />
//       </div>

//       {/* Content */}
//       <div className="relative z-10 text-center text-white px-6 sm:px-8 py-8 w-full max-w-4xl mx-auto">
//         {/* WELCOME */}
//         <h2 className="font-cinzel tracking-wide text-lg sm:text-xl md:text-2xl lg:text-[2.55rem] font-bold text-green-400 md:mb-4">
//           <span className="text-[1.2em]  leading-none">W</span>
//           ELCOME
//         </h2>

//         {/* TO */}
//         <h2 className="font-cinzel text-lg sm:text-xl md:text-2xl lg:text-[2.55rem] font-bold text-green-400 md:mb-4 tracking-wide">
//           TO
//         </h2>

//         {/* THE SECOND WIFE */}
//         <h2 className="font-cinzel text-lg sm:text-xl md:text-2xl lg:text-[2.55rem] font-bold text-green-400 mb-2 md:mb-4 tracking-wide">
//           <span className="text-[1.2em] leading-none">T</span>
//           HE <span className="text-[1.2em] leading-none">S</span>ECOND{" "}
//           <span className="text-[1.2em] leading-none">W</span>IFE
//         </h2>

//         {/* Divider */}
//         <div className="w-full max-w-[730px] h-px bg-white my-2 mx-auto" />

//         {/* Tagline */}
//         <div className="my-2">
//           <p className="font-cinzel text-lg sm:text-xl md:text-3xl lg:text-[2.25rem] font-bold text-white mt-2 md:mt-6 tracking-wide">
//             <span className="text-[1.1em] leading-none">S</span>HE{" "}
//             <span className="text-[1.1em] leading-none">A</span>TE IN{" "}
//             <span className="text-[1.1em] leading-none">P</span>EACE —{" "}
//             <span className="text-[1.1em] leading-none">B</span>ECAUSE
//           </p>

//           <p
//             className="font-cinzel
//             text-lg sm:text-xl md:text-3xl lg:text-[2.25rem]
//             font-bold text-white mt-2 md:mt-4 leading-snug md:leading-normal tracking-wide"
//           >
//             THE <span className="text-[1.1em] leading-none">S</span>ECOND{" "}
//             <span className="text-[1.1em] leading-none">W</span>IFE{" "}
//             <span className="text-[1.1em] leading-none">C</span>OOKED IN{" "}
//             <span className="whitespace-nowrap">
//               <br className="hidden md:block" />
//               <span className="md:mt-3 md:inline-block">
//                 <span className="text-[1.1em] leading-none tracking-wide">
//                   S
//                 </span>
//                 TYLE!
//               </span>
//             </span>
//           </p>
//         </div>

//         {/* Divider */}
//         <div className="w-full max-w-[730px] h-px bg-white my-2 mx-auto md:mt-6" />

//         {/* Description */}

//          <p>
//           She deserves more than just a break—she deserves flavor crafted with
//           care. At The Second Wife, every dish is a love letter from our kitchen
//           to your table. Let her sit back, savor, and be truly served — because
//           the second wife cherish and honors her devotion, resilience and
//           wisdom.
//         </p>
//       </div>
//     </section>
//   );
// }

// export default Hero;

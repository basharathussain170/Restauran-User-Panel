import { IMAGES } from "../config";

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

        <div>
          <p className="text-white md:text-2xl pt-2 text-center">
            She deserves more than just a break—she deserves flavor crafted with
            care. At The Second Wife, every dish is a love letter from our
            kitchen to your table. Let her sit back, savor, and be truly served
            — because the second wife cherish and honors her devotion,
            resilience and wisdom.{" "}
          </p>
        </div>

      </div>
        <div className="w-full h-10">
          <div className="bg-orange-600 flex flex-col items-center justify-center">
            <p className="text-white font-bold">7 DAYS OF FLAVOURS!</p>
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

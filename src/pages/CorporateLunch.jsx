import React from "react";
import logo from "../assets/corporate/coporate_logo.png";
import background from "../assets/corporate/coporate_background.avif";
import image1 from "../assets/corporate/photo1.avif";
import image2 from "../assets/corporate/image2.avif";
import image3 from "../assets/corporate/image3.webp";

const Ornament = ({ text }) => (
  <div className="flex items-center justify-center gap-3 mb-1">
    <div className="flex-1 max-w-[50px] h-[3px] bg-[#da8700]" />
    <span className="font-cinzel text-lg  uppercase text-[#da8700] whitespace-nowrap">
      {text}
    </span>
    <div className="flex-1 max-w-[50px] h-[3px] bg-[#da8700]" />
  </div>
);

export default function CorporateLunch() {
  return (
    <div className="font-sans text-[#1a1a1a] bg-white">
      {/* ── HERO ── */}
      <div className="px-4 md:px-24">
        <section className="relative w-full min-h-[340px] flex items-center justify-center overflow-hidden rounded-2xl">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${background})` }}
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 text-center px-6 py-12">
            <img
              src={logo}
              alt="The Second Wife"
              className="h-[clamp(80px,12vw,140px)] mb-4 mx-auto block"
            />
            <div className="font-cinzel text-[clamp(1.4rem,3.5vw,2.2rem)] font-bold text-white mb-2">
              Corporate Lunch by The Second Wife
            </div>
            <div className="font-sansita text-[#FFC800] md:text-lg mx-auto md:tracking-wide">
              Fresh, flavorful meals delivered to your office—so your team can
              focus on what matters.
            </div>
          </div>
        </section>
      </div>

      {/* ── VENUE SECTION ── */}
      <section className="max-w-[1200px] mx-auto px-6 py-14 text-center">
        <h2 className="font-cinzel text-[clamp(1.2rem,3vw,1.8rem)] font-bold text-[#1a1a1a] mb-2">
          Corporate Lunch &amp; Meeting Venue
        </h2>
        <p className="text-lg tracking-wider text-[#1a1a1a] font-sansita mb-8">
          Host your next team or quarterly meeting at The Second Wife
        </p>

        <div className="grid grid-cols-3 max-[640px]:grid-cols-1 gap-4 my-7">
          <img
            src={image1}
            alt="Team lunch"
            className="w-full h-[220px] object-cover rounded-xl block"
          />
          <img
            src={image2}
            alt="Restaurant interior"
            className="w-full h-[220px] object-cover rounded-xl block"
          />
          <img
            src={image3}
            alt="Corporate event"
            className="w-full h-[220px] object-cover rounded-xl block"
          />
        </div>

        <p className="text-lg tracking-wider text-[#1a1a1a] font-sansita">
          A stylish, professional setting for corporate gatherings.
        </p>

        {/* ── PACKAGES ── */}
        <div className="mt-10">
          <Ornament text="Why Choose Our Venue" />
          <h2 className="font-cinzel text-[clamp(1.2rem,3vw,1.8rem)] font-bold text-[#1a1a1a] mb-2">
            Corporate Lunch Packages
          </h2>
          <p className="text-lg text-[#555] mb-8 font-sansita tracking-wide">
            Choose the experience that fits your team
          </p>

          <div className="grid grid-cols-3 max-[900px]:grid-cols-1 gap-5 mt-8">
            {/* Card 1 */}
            <div className="relative rounded-2xl overflow-hidden min-h-[340px] flex flex-col justify-end">
              <img
                src={image1}
                alt="Team Match Lunch"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(34,85,34,0.88) 45%, rgba(34,85,34,0.10) 100%)",
                }}
              />
              <div className="absolute top-[14px] left-[14px] bg-[#2d6a2d] text-white text-[0.72rem] font-bold px-4 py-1 rounded-full z-10">
                Perfect for small teams
              </div>
              <div className="relative z-10 p-5 text-white">
                <div className="font-cinzel text-[clamp(1.1rem,2.5vw,1.4rem)] font-bold uppercase tracking-wide mb-2 text-left">
                  Team Match Lunch
                </div>
                <div className="text-[0.95rem] leading-relaxed text-left font-sansita tracking-wide">
                  Delicious meals delivered for your team. Keep everyone fueled
                  and happy with our curated lunch options.
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="relative rounded-2xl overflow-hidden min-h-[340px] flex flex-col justify-end">
              <img
                src={image2}
                alt="Quality Meeting"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(180,120,10,0.90) 45%, rgba(180,120,10,0.10) 100%)",
                }}
              />
              <div className="absolute top-[14px] left-[14px] bg-[#2d6a2d] text-white text-[0.72rem] font-bold px-4 py-1 rounded-full z-10">
                Most popular
              </div>
              <div className="relative z-10 p-5 text-white">
                <div className="font-cinzel text-[clamp(1.1rem,2.5vw,1.4rem)] font-bold uppercase tracking-wide mb-2 text-left">
                  Quality &amp; Stylish Meeting
                </div>
                <div className="text-[0.95rem] leading-relaxed text-left font-sansita tracking-wide">
                  Impress clients and colleagues. A refined setting with great
                  food and professional service for your meetings.
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="relative rounded-2xl overflow-hidden min-h-[340px] flex flex-col justify-end">
              <img
                src={image3}
                alt="Full Venue Event"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(140,20,20,0.90) 45%, rgba(140,20,20,0.10) 100%)",
                }}
              />
              <div className="absolute top-[14px] left-[14px] bg-[#a31515] text-white text-[0.72rem] font-bold px-4 py-1 rounded-full z-10">
                Premium experience
              </div>
              <div className="relative z-10 p-5 text-white">
                <div className="font-cinzel text-[clamp(1.1rem,2.5vw,1.4rem)] font-bold uppercase tracking-wide mb-2 text-left">
                  Full Venue Corporate Event
                </div>
                <div className="text-[0.95rem] leading-relaxed text-left font-sansita tracking-wide">
                  Take over the space for offsites, celebrations, or all-hands.
                  Full venue hire with bespoke menus and setup.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CORPORATE LUNCH INFO ── */}
      <section className="max-w-[1200px] mx-auto px-6 text-center">
        {/* <div className=" border-t-2 border-[#da8700]  mx-auto" /> */}
        <Ornament text="Corporate Lunch" />
        <p className="mx-auto mb-10 text-lg  text-[#333] tracking-wider font-sansita">
          Treat your team to authentic Indian and Asian cuisine without leaving
          the office. The Second Wife Corporate Lunch brings the same homemade
          quality and bold flavors you love—perfect for meetings, celebrations,
          or everyday lunch.
        </p>

        <hr className="border-none border-t border-[#ddd] max-w-[1100px] mx-auto" />

        {/* WHAT WE OFFER */}
        <div className="mt-10">
          <div className=" border-t-2 border-[#da8700]  mx-auto" />
          <Ornament text="What We Offer" />
          <ul className="list-none mx-auto mb-10 text-left">
            {[
              "Custom menus for dietary needs (vegetarian, vegan, gluten-free)",
              "Flexible order sizes—from small teams to company-wide",
              "On-time delivery or set-up at your venue",
              "Disposable or reusable serving options",
            ].map((item) => (
              <li
                key={item}
                className="py-[2px] text-lg font-sansita text-[#333] tracking-wide flex items-start gap-[10px]"
              >
                <span className="text-[#da8700] text-[1.3rem] leading-[1.2] shrink-0 ">
                  •
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className=" border-t-2 border-[#da8700]  mx-auto" />
        </div>

        {/* <hr className="border-none border-t border-[#ddd] max-w-[1100px] mx-auto mt-10" /> */}

        {/* HOW IT WORKS */}
        <div className="mt-2">
          <Ornament text="How It Works" />
          <div className="grid grid-cols-3 max-[640px]:grid-cols-1 gap-5 mt-7">
            {[
              {
                num: "1",
                title: "Get in touch",
                desc: "Contact us with your date, headcount, and preferences.",
              },
              {
                num: "2",
                title: "Choose your menu",
                desc: "Pick from our curated options or request a custom menu.",
              },
              {
                num: "3",
                title: "We deliver",
                desc: "We deliver and set up on time so you can enjoy a hassle-free lunch.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-[#f9f8f6] rounded-xl p-7 text-left"
              >
                <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#da8700] text-white font-bold text-[1rem] mb-[14px] font-cinzel">
                  {step.num}
                </div>
                <div className="font-cinzel text-[1.05rem] font-bold capitalize mb-2 tracking-[0.5px]">
                  {step.title}
                </div>
                <p className="text-[15px] text-[#333] leading-[1.6] font-sansita tracking-wide">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* <hr className="border-none border-t border-[#ddd] max-w-[1100px] mx-auto mt-12" /> */}

        {/* WHY CHOOSE US */}
        <div className="mt-6">
          <div className=" border-t-2 border-[#da8700]  mx-auto" />
          <Ornament text="Why Choose Us" />
          <p className="mx-auto text-lg  text-[#333] tracking-wider font-sansita mb-4">
            Fresh ingredients, consistent quality, and a team that cares about
            your experience.
          </p>
          <div className="flex flex-wrap gap-[10px] justify-center mt-4">
            {[
              "Fresh & homemade",
              "Flexible menus",
              "On-time delivery",
              "Great for teams",
            ].map((t) => (
              <span
                key={t}
                className="border-[1.5px] border-[#ff9d00] text-[#da8700] rounded-full px-5 py-[7px] text-[0.85rem] font-bold bg-[#fef2de] font-sansita"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <div className="text-center mx-auto px-6 pb-16 pt-12">
        <div className="font-cinzel text-[clamp(1rem,3vw,1.5rem)] font-bold mb-5">
          Ready to bring The Second Wife to your office?
        </div>
        <button className="block w-full max-w-[1150px] mx-auto bg-[#ff9d00] text-white font-cinzel text-[1rem] font-bold tracking-normal uppercase border-none rounded-lg py-2 cursor-pointer ">
          Request a Quote
        </button>
      </div>
    </div>
  );
}

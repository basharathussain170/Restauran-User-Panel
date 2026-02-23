import React from "react";

function Reservation() {
  return (
    <section className="relative py-16 md:py-24 bg-cover bg-center">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('/your-bg.jpg')] bg-cover bg-center"></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="relative max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-[30px] p-8 md:p-16">
          {/* Grid Layout */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* LEFT ICON (Desktop) / TOP ICON (Mobile) */}
            <div className="flex justify-center">
              <div className="w-64 h-64 md:w-96 md:h-96 rounded-full border-[14px] border-[#d4a03c] flex items-center justify-center">
                {/* Replace with your image */}
                <img
                  src="/icon.png"
                  alt="Reservation"
                  className="w-32 md:w-52"
                />
              </div>
            </div>

            {/* RIGHT FORM */}
            <div>
              {/* Small Heading */}
              <div className="text-center">
                <div className="w-12 h-[3px] bg-[#d4a03c] mx-auto mb-3"></div>

                <p className="uppercase tracking-widest font-cinzel font-semibold text-gray-700">
                  Book A Table
                </p>
              </div>

              {/* Main Heading */}
              <h2 className="text-2xl md:text-3xl font-cinzel font-bold mt-3 mb-8 text-center ">
                Make A Reservation
              </h2>

              {/* Form */}
              <div className="space-y-5">
                <div>
                  <label className="block mb-2 font-cinzel font-semibold">
                    Select Date
                  </label>
                  <input
                    // type="date"
                    placeholder="SELECT DATE"
                    className="w-full bg-gray-100 rounded-xl p-3 outline-none font-cinzel placeholder:text-gray-700 placeholder:opacity-100 hover:bg-gray-200 transition-colors duration-300"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-cinzel font-semibold">
                    Select Time
                  </label>
                  <input
                    // type="time"
                    placeholder="SELECT TIME"
                    className="w-full bg-gray-100 rounded-xl p-3 outline-none font-cinzel placeholder:text-gray-700 placeholder:opacity-100 hover:bg-gray-200 transition-colors duration-300"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-cinzel font-semibold">
                    Number of People
                  </label>

                  <input
                    type="number"
                    placeholder="Number of People"
                    className="w-full bg-gray-100 rounded-xl p-3 outline-none font-cinzel placeholder:text-gray-700 placeholder:opacity-100 hover:bg-gray-200 transition-colors duration-300"
                  />
                </div>

                <div>
                  <label className="block mb-2">Notes</label>

                  <textarea
                    rows="3"
                    placeholder="e.g. Please provide 2 baby chair"
                    className="w-full bg-gray-100 rounded-xl p-3 border-none outline-none focus:outline-none focus:ring-0 resize-none placeholder:text-gray-700 placeholder:opacity-100 hover:bg-gray-200 transition-colors duration-300"
                  ></textarea>
                </div>
                <div>
                  <button className="w-full bg-[rgba(251,98,3,0.84)] text-white py-2 rounded-xl font-cinzel font-semibold hover:bg-[#e1a009] transition-colors duration-300">
                    FIND A TABLE
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Reservation;

export default function ContactPage() {
  return (
    <section
      className="
        w-full
        bg-[#efefef]
        py-12
        px-[15px]
        font-['Playfair_Display',serif]
      "
    >
      {/* ⭐ LOAD FONT ONLY FOR THIS PAGE */}
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      {/* ================= HEADER ================= */}
      <div className="max-w-7xl mx-auto bg-[#cc7a00] rounded-[28px] py-10 text-center text-white">
        <span className="bg-white text-[#cc7a00] text-[13px] px-5 py-2 rounded-xl font-semibold">
          WRITE TO US
        </span>

        <h2 className="mt-4 text-[30px] font-semibold tracking-wide">
          GET IN TOUCH
        </h2>
      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 mt-16">

        {/* ================= LEFT FORM ================= */}
        <div className="bg-[#f6f6f6] border border-[#d6d6d6] rounded-[12px] p-7">

          <h3 className="text-[22px] font-semibold">LET’S TALK!</h3>

          <p className="text-[#444] text-[15px] mt-1">
            Get in touch us using the enquiry form or contact details below
          </p>

          <div className="border-b border-[#e3c8a6] my-5"></div>

          {/* ⭐ FORM */}
          <form className="space-y-4">

            <input
              placeholder="Enter full name"
              className="
                w-full
                bg-[#e9e9e9]
                rounded-lg
                px-4
                py-3
                outline-none
                placeholder:font-['Playfair_Display',serif]
              "
            />

            <input
              placeholder="Enter email address"
              className="
                w-full
                bg-[#e9e9e9]
                rounded-lg
                px-4
                py-3
                outline-none
                placeholder:font-['Playfair_Display',serif]
              "
            />

            <input
              placeholder="Enter phone number"
              className="
                w-full
                bg-[#e9e9e9]
                rounded-lg
                px-4
                py-3
                outline-none
                placeholder:font-['Playfair_Display',serif]
              "
            />

            <textarea
              rows={4}
              placeholder="Enter message"
              className="
                w-full
                bg-[#e9e9e9]
                rounded-lg
                px-4
                py-3
                outline-none
                placeholder:font-['Playfair_Display',serif]
              "
            />

            <button
              type="button"
              className="
                w-full
                bg-[#cc7a00]
                text-white
                font-semibold
                py-3
                rounded-lg
                hover:bg-[#b96f00]
                transition
              "
            >
              SUBMIT
            </button>
          </form>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="flex flex-col items-center lg:items-start">

          {/* IMAGE */}
          <img
            src="https://cdn-icons-png.flaticon.com/512/561/561127.png"
            alt="contact"
            className="w-[260px] mb-10 opacity-90"
          />

          {/* CONTACT DETAILS */}
          <div className="space-y-6">

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg border border-[#ccc] flex items-center justify-center">
                📞
              </div>
              <div>
                <p className="text-[18px] font-medium">Phone Number</p>
                <p className="text-[#444]">(408) 963-6690</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg border border-[#ccc] flex items-center justify-center">
                ✉️
              </div>
              <div>
                <p className="text-[18px] font-medium">Email Address</p>
                <p className="text-[#444]">thesecondwifeusa@gmail.com</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg border border-[#ccc] flex items-center justify-center">
                📍
              </div>
              <div>
                <p className="text-[18px] font-semibold">Address</p>
                <p className="text-[#444] text-[14px]">
                  Address: 50 Skyport drive, suite 40, San Jose, CA 95110
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

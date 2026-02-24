import { useState } from "react";
import Lottie from "lottie-react";
import emailAnimation from "../assets/contact_us.json";
import { FiPhone } from "react-icons/fi";
import { MdOutlineEmail } from "react-icons/md";
import { RiMapPinLine } from "react-icons/ri";

export default function ContactPage() {

  // ⭐ FORM STATE
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ⭐ VALIDATION
  const handleSubmit = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Please enter your name";
    if (!form.email.trim()) newErrors.email = "Please enter your email address";
    if (!form.phone.trim()) newErrors.phone = "Please enter your phone number";
    if (!form.message.trim()) newErrors.message = "Please enter your message";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Form Submitted:", form);
    }
  };

  return (
    <section className="w-full  lg:mt-20  py-12 px-4 sm:px-6 font-['Playfair_Display',serif]">

      {/* FONT */}
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&display=swap"
        rel="stylesheet"
      />

      {/* ================= HEADER ================= */}
      <div className="max-w-6xl mx-auto bg-[#DA8700] rounded-[20px] sm:rounded-[28px] py-8 sm:py-10 text-center text-white">
        <span className="bg-white text-[#DA8700] text-[12px] sm:text-[13px] px-4 py-2 rounded-xl font-semibold">
          WRITE TO US
        </span>

        <h2 className="mt-4 text-[20px] sm:text-[30px] font-semibold tracking-wide">
          GET IN TOUCH
        </h2>
      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-14 mt-12 sm:mt-16">

        {/* ================= LEFT FORM ================= */}
        <div className="bg-[#f6f6f6] border border-[#d6d6d6] rounded-[12px] p-5 sm:p-7">

          <h3 className="text-[20px] sm:text-[22px] font-semibold">LET’S TALK!</h3>

          <p className="text-[#444] text-[18px] sm:text-[15px] mt-1">
            Get in touch us using the enquiry form or contact details below
          </p>

          <div className="border-b border-[#e3c8a6] my-5"></div>

          {/* ⭐ FORM */}
          <form className="space-y-4" onSubmit={(e)=>e.preventDefault()}>

            {/* NAME */}
            <div>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter full name"
                className={`w-full placeholder:text-gray-900 bg-[#e9e9e9] rounded-lg px-4 py-3 outline-none ${
                  errors.name ? "border border-red-500" : ""
                }`}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* EMAIL */}
            <div>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email address"
                className={`w-full placeholder:text-gray-900 bg-[#e9e9e9] rounded-lg px-4 py-3 outline-none ${
                  errors.email ? "border border-red-500" : ""
                }`}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* PHONE */}
            <div>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className={`w-full placeholder:text-gray-900 bg-[#e9e9e9] rounded-lg px-4 py-3 outline-none ${
                  errors.phone ? "border border-red-500" : ""
                }`}
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>

            {/* MESSAGE */}
            <div>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={4}
                placeholder="Enter message"
                className={`w-full bg-[#e9e9e9] placeholder:text-gray-900
                  rounded-lg px-4 py-3 outline-none ${
                  errors.message ? "border border-red-500" : ""
                }`}
              />
              {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full bg-[#DA8700] text-white font-semibold py-3 rounded-lg hover:bg-[#b96f00] transition"
            >
              SUBMIT
            </button>
          </form>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="flex flex-col items-center lg:items-start">

          <Lottie
            animationData={emailAnimation}
            loop
            className="w-[250px] sm:w-[350px] mb-10 opacity-90"
          />

          {/* CONTACT DETAILS */}
       <div className="space-y-6">

  <div className="flex gap-4">
    <div className="w-10 h-10 rounded-lg border border-[#ccc] flex items-center justify-center">
      <FiPhone size={20}  className="text-[#DA8700]" />
    </div>
    <div>
      <p className="text-[20px] font-medium">Phone Number</p>
      <p className="text-black">(408) 963-6690</p>
    </div>
  </div>

  <div className="flex gap-4">
    <div className="w-10 h-10 rounded-lg border border-[#ccc] flex items-center justify-center">
      <MdOutlineEmail size={20}  className="text-[#DA8700]" />
    </div>
    <div>
      <p className="text-[20px] font-medium">Email Address</p>
      <p className="text-black">thesecondwifeusa@gmail.com</p>
    </div>
  </div>

  <div className="flex gap-4">
    <div className="w-10 h-10 rounded-lg border border-[#ccc] flex items-center justify-center">
      <RiMapPinLine size={20}  className="text-[#DA8700]"/>
    </div>
    <div>
      <p className="text-[20px] font-semibold">Address</p>
      <p className="text-black text-[14px]">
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
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logoMain from "../assets/logo.svg"; // ✅ add logo import

export default function Register() {
  const navigate = useNavigate();

  // 🔥 states
  const [form, setForm] = useState({
    email: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // submit
  const handleRegister = () => {
    setErrorMsg("");

    if (!form.email) {
      setLoading(true);

      setTimeout(() => {
        setLoading(false);
        setErrorMsg("ALL FIELDS ARE REQUIRED");
      }, 700);

      return;
    }

    console.log("Register success");
  };

  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-[4px] scale-110"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1600&auto=format&fit=crop')",
        }}
      />

      <div className="absolute inset-0 bg-black/50"></div>

      {/* CARD */}
      <div className="relative bg-[#DA8700] w-[500px] max-w-[80%] rounded-xl px-10 py-8 text-center shadow-2xl">

        {/* ✅ LOGO IMAGE */}
        <img
          src={logoMain}
          alt="The Second Wife"
          className="mx-auto w-auto max-h-16 sm:max-h-20 md:max-h-24 object-contain"
        />

        {/* FORM */}
        <div className="mt-8 space-y-4">
          <input
            name="email"
            onChange={handleChange}
            placeholder="Enter email address"
            className="w-full bg-gray-200 px-4 py-3 rounded-md outline-none text-sm"
          />

          {/* REGISTER */}
          <button
            onClick={handleRegister}
            className="w-full bg-red-500 hover:bg-red-600 transition text-white py-3 rounded-md text-sm font-semibold tracking-wide"
          >
            SUBMIT
          </button>
        </div>
      </div>

      {/* 🔥 LOADER */}
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="w-14 h-14 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* 🔥 ERROR MESSAGE */}
      {errorMsg && (
        <div className="fixed bottom-10 bg-gray-700 text-white px-6 py-2 rounded-md text-xs tracking-wide">
          {errorMsg}
        </div>
      )}
    </section>
  );
}
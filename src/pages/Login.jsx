import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logoMain from "../assets/logo.svg"; // ✅ correct import

export default function Login() {
  const navigate = useNavigate();

  // 🔥 states
  const [form, setForm] = useState({
    mobile: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // submit
  const handleLogin = () => {
    setErrorMsg("");

    // ❌ validation
    if (!form.password || (!form.mobile && !form.email)) {
      setLoading(true);

      setTimeout(() => {
        setLoading(false);
        setErrorMsg("ALL FIELDS ARE REQUIRED");
      }, 700);

      return;
    }

    // ✅ success logic later
    console.log("Login success");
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
      <div className="relative bg-[#d88900] w-[560px] max-w-[94%] rounded-xl px-10 py-10 text-center shadow-2xl">

        {/* ✅ LOGO */}
        <img
          src={logoMain}
          alt="The Second Wife"
          className="mx-auto h-auto w-auto max-h-16 sm:max-h-20 md:max-h-24 object-contain"
        />

        {/* FORM */}
        <div className="mt-8 space-y-4">

          <input
            name="mobile"
            onChange={handleChange}
            placeholder="Enter mobile number"
            className="w-full placeholder:text-gray-700 placeholder:md:text-lg placeholder:text-[18px] px-4 py-3 rounded-md outline-none "
          />

          {/* OR */}
          <div className="flex items-center gap-3 text-white text-xs">
            <div className="h-[1px] bg-white/60 flex-1"></div>
            OR
            <div className="h-[1px] bg-white/60 flex-1"></div>
          </div>

          <input
            name="email"
            onChange={handleChange}
            placeholder="Enter email address"
            className="w-full  placeholder:text-gray-700 placeholder:md:text-lg placeholder:text-[18px] px-4 py-3 rounded-md outline-none"
          />

          <input
            name="password"
            type="password"
            onChange={handleChange}
            placeholder="Enter password"
            className="w-full placeholder:text-gray-700 placeholder:md:text-lg placeholder:text-[18px] px-4 py-3 rounded-md outline-none text-sm"
          />

          <p
            onClick={() => navigate("/forget-password")}
            className="text-right text-white text-sm md:text-lg cursor-pointer hover:underline"
          >
            Forget Password?
          </p>

          {/* LOGIN BUTTON */}
          <button
            onClick={handleLogin}
            className="w-full bg-red-500 hover:bg-red-600 transition text-white py-3 rounded-md text-sm font-bold tracking-wide font-cinzel"
          >
            LOGIN
          </button>

          <button
            onClick={() => navigate("/register")}
            className="w-full bg-gray-700 hover:bg-gray-800 transition text-white py-3 rounded-md text-sm font-semibold tracking-wide font-cinzel"
          >
            REGISTER NOW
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
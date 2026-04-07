import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth";
import errorHandler from "../utils/errorHandler";
import logoMain from "../assets/logo.svg";
import login_background from "../image/login_background.avif";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone_number: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // register click
  const handleRegister = async () => {
    setErrorMsg("");

    if (
      !form.name ||
      !form.phone_number ||
      !form.email ||
      !form.password ||
      !form.confirm
    ) {
      setErrorMsg("ALL FIELDS ARE REQUIRED");
      return;
    }

    if (form.password !== form.confirm) {
      setErrorMsg("PASSWORDS DO NOT MATCH");
      return;
    }

    try {
      setLoading(true);
      const payload = {
        name: form.name,
        phone_number: form.phone_number,
        email: form.email,
        password: form.password,
      };

      const res = await registerUser(payload);

      console.log(res.data);

      setLoading(false);

      setErrorMsg("REGISTER SUCCESS");

      setTimeout(() => {
        navigate("/verify-otp");
      }, 1000);
    } catch (err) {
      setLoading(false);
      setErrorMsg(errorHandler(err));
    }
  };

  useEffect(() => {
    if (!errorMsg) return;
    const timer = setTimeout(() => setErrorMsg(""), 3000);
    return () => clearTimeout(timer);
  }, [errorMsg]);

  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* BACKGROUND */}
      <div
        className="absolute  inset-0 bg-cover bg-center blur-[5px] scale-100"
        style={{
          backgroundImage: `url(${login_background})`,
        }}
      />

      <div className="absolute inset-0 bg-black/1"></div>

      {/* CARD */}
      <div className="relative bg-[#DA8700] w-[500px] max-w-[80%] rounded-xl px-10 py-8 text-center shadow-2xl">
        {/* ✅ LOGO IMAGE (REPLACED TEXT LOGO) */}
        <img
          src={logoMain}
          alt="The Second Wife"
          className="mx-auto w-auto max-h-16 sm:max-h-20 md:max-h-24 object-contain"
        />

        {/* FORM */}
        <div className="mt-8 space-y-4">
          <input
            name="name"
            onChange={handleChange}
            placeholder="Enter full name"
            className="w-full bg-gray-200 px-4 py-3 rounded-md outline-none text-sm"
          />
          <input
            name="phone_number"
            onChange={handleChange}
            placeholder="Enter mobile number"
            className="w-full bg-gray-200 px-4 py-3 rounded-md outline-none text-sm"
          />
          <input
            name="email"
            onChange={handleChange}
            placeholder="Enter email address"
            className="w-full bg-gray-200 px-4 py-3 rounded-md outline-none text-sm"
          />
          <input
            name="password"
            type="password"
            onChange={handleChange}
            placeholder="Enter password"
            className="w-full bg-gray-200 px-4 py-3 rounded-md outline-none text-sm"
          />
          <input
            name="confirm"
            type="password"
            onChange={handleChange}
            placeholder="Confirm password"
            className="w-full bg-gray-200 px-4 py-3 rounded-md outline-none text-sm"
          />

          <button
            onClick={handleRegister}
            className="w-full bg-red-500 hover:bg-red-600 transition text-white py-3 rounded-md text-sm font-semibold tracking-wide"
          >
            REGISTER
          </button>

          <button
            onClick={() => navigate("/login")}
            className="w-full bg-gray-700 hover:bg-gray-800 transition text-white py-3 rounded-md text-sm font-semibold tracking-wide"
          >
            LOGIN NOW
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
        <div className="fixed bottom-28 sm:bottom-20 bg-gray-700 text-white px-4 py-2 rounded-md text-sm tracking-wide font-cinzel">
          {errorMsg}
        </div>
      )}
    </section>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logoMain from "../assets/logo.svg"; //
import { forgetPassword } from "../api/auth";
import errorHandler from "../utils/errorHandler";
import login_background from "../image/login_background.avif";

export default function Register() {
  const navigate = useNavigate();

  //  states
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
  const handleRegister = async () => {
    setErrorMsg("");

    if (!form.email) {
      setErrorMsg("EMAIL IS REQUIRED");
      return;
    }

    try {
      setLoading(true);
      await forgetPassword({ email: form.email });
      setLoading(false);
      setErrorMsg("OTP SENT TO YOUR EMAIL");
      setTimeout(
        () =>
          navigate("/verify-otp", {
            state: { email: form.email, type: "forgot-password" },
          }),
        1000,
      );
    } catch (err) {
      setLoading(false);
      setErrorMsg(errorHandler(err));
    }
  };

  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-[5px] scale-100"
        style={{
          backgroundImage: `url(${login_background})`,
        }}
      />

      <div className="absolute inset-0 bg-black/1"></div>

      {/* CARD */}
      <div className="relative bg-[#DA8700] w-[550px] max-w-[90%] rounded-xl px-10 py-8 text-center shadow-2xl">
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
            className="w-full bg-white px-4 py-2.5 rounded-xl outline-none text-lg placeholder:text-black mb-6"
          />

          {/* REGISTER */}
          <button
            onClick={handleRegister}
            className="w-full bg-red-500 hover:bg-red-600 transition text-white py-3 rounded-xl text-sm font-semibold tracking-wide font-cinzel"
          >
            Submit
          </button>
        </div>
      </div>

      {/*  LOADER */}
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="w-14 h-14 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/*  ERROR MESSAGE */}
      {errorMsg && (
        <div className="fixed bottom-10 bg-gray-700 text-white px-6 py-2 rounded-md text-xs tracking-wide font-cinzel">
          {errorMsg}
        </div>
      )}
    </section>
  );
}

import { useState, useEffect, use } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import logoMain from "../assets/logo.svg";
import login_background from "../image/login_background.avif";
import { loginUser } from "../api/auth";
import errorHandler from "../utils/errorHandler";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const successMsg = location.state?.success;

  const [form, setForm] = useState({
    phone_number: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(successMsg || "");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    setErrorMsg("");
    if (!form.password) {
      setErrorMsg("Password Is Required");
      return;
    }
    if (!form.email.trim() && !form.phone_number.trim()) {
      setErrorMsg("Enter Email or Phone Number");
      return;
    }
    if (form.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) {
        setErrorMsg("Invalid Email");
        return;
      }
    }

    if (form.phone_number) {
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(form.phone_number)) {
        setErrorMsg("Invalid Phone Number");
        return;
      }
    }

    try {
      setLoading(true);
      const payload = {
        password: form.password,
        ...(form.phone_number
          ? { phone_number: form.phone_number }
          : { email: form.email }),
      };
      const res = await loginUser(payload);
      localStorage.setItem("token", res?.data?.data?.token);
      console.log(res?.data?.data);
      setLoading(false);
      setErrorMsg(res?.data?.message);
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (err) {
      setLoading(false);
      const message = err?.response?.data?.message || "Something went wrong";
      setErrorMsg(message);
      if (message.toLowerCase().includes("email not verified")) {
        navigate("/verify-otp", {
          state: {
            email: form.email,
            error: message,
          },
        });
      }
    }
  };

  // Auto-clear error after 3 seconds
  useEffect(() => {
    if (!errorMsg) return;
    const timer = setTimeout(() => setErrorMsg(""), 3000);
    return () => clearTimeout(timer);
  }, [errorMsg]);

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
      <div className="relative bg-[#d88900] w-[550px] max-w-[84%] rounded-xl px-5 py-10 text-center shadow-2xl">
        {/*  LOGO */}
        <img
          src={logoMain}
          alt="The Second Wife"
          className="mx-auto h-auto w-auto max-h-16 sm:max-h-20 md:max-h-24 object-contain"
        />

        {/* FORM */}
        <div className="mt-8 space-y-4">
          <input
            name="phone_number"
            onChange={handleChange}
            disabled={form.email} // Disable if email is entered
            placeholder="Enter mobile number"
            className="w-full placeholder:text-gray-700 placeholder:md:text-lg placeholder:text-[18px] px-4 py-3 rounded-xl outline-none text-lg font-bold placeholder:font-normal disabled:opacity-100 disabled:cursor-not-allowed disabled:bg-white disabled:text-inherit"
          />

          {/* OR */}
          <div className="flex items-center gap-3 text-white text-xs">
            <div className="h-[1px] bg-white flex-1"></div>
            <span className="font-cinzel">OR</span>
            <div className="h-[1px] bg-white flex-1"></div>
          </div>

          <input
            name="email"
            disabled={form.phone_number} // Disable if phone number is entered
            onChange={handleChange}
            placeholder="Enter email address"
            className="w-full placeholder:text-gray-700 placeholder:md:text-lg placeholder:text-[18px] px-4 py-3 rounded-xl outline-none text-lg font-bold placeholder:font-normal disabled:opacity-100 disabled:cursor-not-allowed disabled:bg-white disabled:text-inherit"
          />

          <input
            name="password"
            type="text"
            onChange={handleChange}
            placeholder="Enter password"
            className="w-full placeholder:text-gray-700 placeholder:md:text-lg placeholder:text-[18px] px-4 py-3 rounded-xl outline-none font-bold placeholder:font-normal"
          />

          <p
            onClick={() => navigate("/forget-password")}
            className="text-right text-white text-sm md:text-lg cursor-pointer mr-2"
          >
            Forget Password?
          </p>

          {/* LOGIN BUTTON */}
          <button
            onClick={handleLogin}
            className="w-full bg-red-500 hover:bg-red-600 transition text-white py-3 rounded-lg text-sm font-bold tracking-wide font-cinzel"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/register")}
            className="w-full bg-gray-700 hover:bg-gray-800 transition text-white py-3 rounded-lg text-sm font-semibold tracking-wide font-cinzel"
          >
            Register Now
          </button>
        </div>
      </div>

      {/*  LOADER */}
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="w-14 h-14 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* ERROR MESSAGE */}
      {errorMsg && (
        <div className="fixed bottom-28 sm:bottom-20 bg-gray-700 text-white px-4 py-2 rounded-md text-sm tracking-wide font-cinzel">
          {errorMsg}
        </div>
      )}
    </section>
  );
}

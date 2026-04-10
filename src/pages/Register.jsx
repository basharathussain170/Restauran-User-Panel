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
      setErrorMsg("All Fields Are Required");
      return;
    }
    // EMAIL VALIDATION
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      setErrorMsg("Invalid Email");
      return;
    }

    const phoneRegex = /^[6-9]\d{9}$/;

    if (!phoneRegex.test(form.phone_number)) {
      setErrorMsg("Invalid Phone Number");
      return;
    }

    if (form.password !== form.confirm) {
      setErrorMsg("Passwords Do Not Match");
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
      if(form?.password.length < 6){
        setLoading(false);
        setErrorMsg("Password must 6 characters");
        return;
      }
      const res = await registerUser(payload);

      console.log(res.data);

      setLoading(false);

      setErrorMsg(res?.data?.message);

      setTimeout(() => {
        navigate("/verify-otp", {
          state: { email: form.email, type: "register" },
        });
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
      <div className="relative bg-[#DA8700] w-[550px] max-w-[85%] rounded-lg px-10 py-8 text-center shadow-2xl">
        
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
            className="w-full bg-white px-4 py-3 rounded-md outline-none text-base font-bold placeholder:font-normal placeholder:text-black"
          />
          <input
            name="phone_number"
            onChange={handleChange}
            placeholder="Enter mobile number"
            className="w-full bg-white px-4 py-3 rounded-md outline-none text-base placeholder:font-normal placeholder:text-black"
          />
          <input
            name="email"
            type="email"
            onChange={handleChange}
            placeholder="Enter email address"
            className="w-full bg-white px-4 py-3 rounded-md outline-none text-base placeholder:font-normal placeholder:text-black"
          />
          <input
            name="password"
            type="text"
            onChange={handleChange}
            placeholder="Enter password"
            className="w-full bg-white px-4 py-3 rounded-md outline-none text-base placeholder:font-normal placeholder:text-black"
          />
          <input
            name="confirm"
            type="text"
            onChange={handleChange}
            placeholder="Confirm password"
            className="w-full bg-white px-4 py-3 rounded-md outline-none text-base placeholder:font-normal placeholder:text-black"
          />

          <button
            onClick={handleRegister}
            className="w-full bg-red-500 hover:bg-red-600 transition text-white py-3  rounded-lg text-base font-semibold tracking-wide font-cinzel"
          >
            Register
          </button>

          <button
            onClick={() => navigate("/login")}
            className="w-full bg-gray-700 hover:bg-gray-800 transition text-white py-3 rounded-lg text-base font-semibold tracking-wide font-cinzel"
          >
            Login Now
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
        <div className="fixed bottom-28 sm:bottom-20 bg-gray-700 text-white px-4 py-2 rounded-md text-sm tracking-wide font-cinzel">
          {errorMsg}
        </div>
      )}
    </section>
  );
}

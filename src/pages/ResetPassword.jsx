import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { resetPassword } from "../api/auth";
import errorHandler from "../utils/errorHandler";
import logoMain from "../assets/logo.svg";
import login_background from "../image/login_background.avif";

function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "";

  const [form, setForm] = useState({
    password: "",
    confirm: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!errorMsg) return;
    const timer = setTimeout(() => setErrorMsg(""), 3000);
    return () => clearTimeout(timer);
  }, [errorMsg]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setErrorMsg("");

    if (!form.password || !form.confirm) {
      setErrorMsg("All Fields Are Required");
      return;
    }

    if (form.password !== form.confirm) {
      setErrorMsg("Passwords Do Not Match");
      return;
    }

    try {
      setLoading(true);
      if(form.password.length < 6){
        setLoading(false);
        setErrorMsg("Password must be 6 characters");
        return;
      }
      const res = await resetPassword({ email, password: form.password });
      setLoading(false);
      setErrorMsg(res?.data?.messages || "Password Reset Successful");
      setTimeout(() => navigate("/login"), 1000);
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
        style={{ backgroundImage: `url(${login_background})` }}
      />
      <div className="absolute inset-0 bg-black/1" />

      {/* CARD */}
      <div className="relative bg-[#DA8700] w-[550px] max-w-[90%] rounded-xl px-10 py-8 text-center shadow-2xl">
        {/* LOGO */}
        <img
          src={logoMain}
          alt="The Second Wife"
          className="mx-auto w-auto max-h-16 sm:max-h-20 md:max-h-24 object-contain"
        />

        {/* FORM */}
        <div className="mt-8 space-y-4">
          <input
            name="password"
            type="text"
            onChange={handleChange}
            placeholder="Enter new password"
            className="w-full bg-white px-4 py-2.5 rounded-lg outline-none text-lg placeholder:text-black "
          />
          <input
            name="confirm"
            type="text"
            onChange={handleChange}
            placeholder="Enter password again"
            className="w-full bg-white px-4 py-2.5 rounded-lg outline-none text-lg placeholder:text-black"
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-red-500 hover:bg-red-600 transition text-white py-3 rounded-lg text-sm font-bold tracking-wide font-cinzel"
          >
            Submit
          </button>
        </div>
      </div>

      {/* LOADER */}
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="w-14 h-14 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* ERROR / SUCCESS MESSAGE */}
      {errorMsg && (
        <div className="fixed bottom-28 sm:bottom-20 bg-gray-700 text-white px-6 py-2 rounded-md text-sm tracking-wide font-cinzel">
          {errorMsg}
        </div>
      )}
    </section>
  );
}

export default ResetPassword
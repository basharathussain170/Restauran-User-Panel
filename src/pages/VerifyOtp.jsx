import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { verifyOtp as verifyOtpAPI } from "../api/auth";
import errorHandler from "../utils/errorHandler";
import logoMain from "../assets/logo.svg";
import login_background from "../image/login_background.avif";

function VerifyAccount() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(0);
  const [toast, setToast] = useState(true);
  const [resendClicked, setResendClicked] = useState(false);
  const inputRefs = useRef([]);

  // Timer only runs after Resend is clicked
  useEffect(() => {
    if (!resendClicked || timer <= 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [timer, resendClicked]);

  const formatTime = (t) => {
    const m = String(Math.floor(t / 60)).padStart(2, "0");
    const s = String(t % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const verifyOtp = async (filledOtp) => {
    if (filledOtp.every((d) => d !== "")) {
      try {
        const finalOtp = filledOtp.join(""); // ["1","2","3"] → "123"

        const payload = {
          otp: finalOtp,
          // agar backend email bhi mangta hai to ye add kar:
          // email: "aryan@gmail.com"
        };

        const res = await verifyOtpAPI(payload);

        console.log(res.data);

        navigate("/login");
      } catch (err) {
        console.log(err);
        alert(errorHandler(err)); // ya toast use kar
      }
    }
  };

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
    // Auto verify when last box filled
    if (index === 5 && value) {
      verifyOtp(newOtp);
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData("text").slice(0, 6).split("");
    const newOtp = [...otp];
    pasted.forEach((char, i) => {
      if (/\d/.test(char)) newOtp[i] = char;
    });
    setOtp(newOtp);
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
    e.preventDefault();
    verifyOtp(newOtp);
  };

  const handleResend = () => {
    if (resendClicked && timer > 0) return; // blocked while timer running
    setOtp(["", "", "", "", "", ""]);
    setTimeout(() => inputRefs.current[0]?.focus(), 50);
    setResendClicked(true);
    setTimer(75); // 1 min 15 sec
    setToast(true);
    setTimeout(() => setToast(false), 3000);
  };

  // While timer is running → Resend is white + disabled
  // Before first click or after timer ends → Resend is red + clickable
  const resendRunning = resendClicked && timer > 0;

  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-[5px] scale-100"
        style={{ backgroundImage: `url(${login_background})` }}
      />
      <div className="absolute inset-0 bg-black/10" />

      {/* CARD */}
      <div className="relative bg-[#DA8700] w-[550px] max-w-[90%] rounded-xl px-10 py-8 text-center shadow-2xl">
        {/* LOGO */}
        <img
          src={logoMain}
          alt="The Second Wife"
          className="mx-auto w-auto max-h-16 sm:max-h-20 md:max-h-24 object-contain"
        />

        {/* HEADING */}
        <h2
          className="text-white font-bold text-2xl mt-12 mb-2 tracking-wide"
          style={{ fontVariant: "small-caps" }}
        >
          Verify Account
        </h2>

        {/* SUBTEXT */}
        <p className="text-white text-xl tracking-wide font-sansita font-medium">
          Please enter the verification code we sent to your email address
        </p>
        <p className="text-white text-xl leading-relaxed tracking-wide font-sansita mt-1 mb-10 font-medium">
          aryan@gmail.com
        </p>

        {/* OTP INPUTS */}
        <div
          className="flex justify-center gap-1 sm:gap-3 mb-8"
          onPaste={handlePaste}
        >
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputRefs.current[i] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="w-11 h-11 sm:w-12 sm:h-12 text-center text-white text-xl font-semibold rounded-md border-[2.5px] border-white bg-transparent outline-none"
              style={{ caretColor: "white" }}
            />
          ))}
        </div>

        {/* TIMER — only visible after first Resend click */}
        {/* {resendClicked && (
          <p className="text-white text-base mb-4 font-sansita">
            {formatTime(timer)}
          </p>
        )} */}

        <p className="text-white text-base mb-4 font-cinzel">
          {resendClicked ? formatTime(timer) : <span>00:00</span>}
        </p>

        {/* RESEND */}
        <p className="text-white text-base tracking-wide mb-6">
          Didn't receive code?{" "}
          <button
            onClick={handleResend}
            disabled={resendRunning}
            className={`transition-colors ${
              resendRunning
                ? "text-white cursor-not-allowed"
                : "text-red-600 cursor-pointer hover:opacity-80"
            }`}
          >
            Resend
          </button>
        </p>
      </div>

      {/* TOAST */}
      {/* {toast && (
        <div className="fixed bottom-10 bg-gray-700 text-white px-6 py-2 rounded-md text-xs tracking-wide">
          OTP SENT SUCCESSFULLY. PLEASE VERIFY.
        </div>
      )} */}
    </section>
  );
}

export default VerifyAccount;

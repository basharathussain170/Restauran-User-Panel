import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { IoLogoYoutube } from "react-icons/io";

import logo from "../assets/logo.svg";

const navItems = [
  { label: "HOME", to: "/" },
  { label: "MENU", to: "/menu" },
  { label: "CORPORATE LUNCH", to: "/corporate-lunch" },
  { label: "CATERING", to: "/catering" },
  { label: "BOOK A TABLE", to: "/book-a-table" },
  { label: "ORDER ONLINE", to: "/order-online" },
  { label: "GALLERY", to: "/gallery" },
  // { label: "BLOGS", to: "/blogs" },
  { label: "CONTACT US", to: "/contact-us" },
  { label: "ABOUT US", to: "/about-us" },
];

function Header({ isScrolled = false }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  };

  const isCompact = isScrolled;

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full max-w-[100vw] overflow-x-hidden text-white bg-[#DA8700] lg:transition-all lg:duration-300">
      {/* Desktop: expanded = stacked (logo top, nav bottom); compact = single row */}
      <div
        className={`relative flex flex-col w-full ${
          isCompact
            ? "py-2 px-3 sm:px-4 md:px-6 lg:py-2.5"
            : "py-4 px-4 sm:py-5 sm:px-6 md:py-6 md:px-8 lg:pt-0 lg:py-6 lg:px-8 lg:pb-6"
        } lg:transition-all lg:duration-300 ${
          isCompact
            ? "lg:flex-row lg:items-center lg:justify-center lg:gap-6"
            : "lg:flex-col lg:gap-4"
        }`}
      >
        {/* Top row: sm/md = hamburger left + logo center; desktop = logo center (no change) */}
        <div
          className={`flex items-center w-full ${
            isCompact ? "lg:hidden" : ""
          } ${!isCompact ? "lg:justify-center" : ""}`}
        >
          {/* sm/md: hamburger at left, logo at middle */}
          <div className="relative flex min-h-[3.5rem] flex-1 items-center justify-between lg:hidden">
            <button
              className="p-2 text-white -m-2 shrink-0 rounded-full hover:bg-white/10 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
            <NavLink
              to="/"
              className="absolute left-1/2 -translate-x-1/2 flex shrink-0 items-center"
              onClick={() => setMobileOpen(false)}
            >
              <img
                src={logo}
                alt="The Second Wife"
                className="h-auto w-auto object-contain max-h-14 sm:max-h-16 md:max-h-20"
              />
            </NavLink>
            <div className="w-10 shrink-0" aria-hidden />
          </div>

          {/* desktop: logo centered */}
          {!isCompact && (
            <NavLink
              to="/"
              className="hidden lg:flex shrink-0 items-center justify-center mt-0"
              onClick={() => setMobileOpen(false)}
            >
              <img
                src={logo}
                alt="The Second Wife"
                className="h-auto w-auto object-contain max-h-14 lg:max-h-20"
              />
            </NavLink>
          )}
        </div>

        {/* Bottom row: nav + login - desktop only */}
        <div className="hidden lg:flex items-center justify-center w-full">
          <nav className="flex flex-row items-center justify-center font-cinzel gap-0 flex-1">
            {navItems.map((item, i) => (
              <span key={item.to} className="flex items-center">
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `text-[16px] font-semibold tracking-wider uppercase py-2 px-[2x] transition border-b-2 border-transparent ${
                      isActive ? "text-white font-black" : "text-slate-100"
                    }`
                  }
                >
                  {item.label}
                </NavLink>

                {/* Separator Line */}
                {i < navItems.length - 1 && (
                  <span className="mx-1 h-6 border-l-2 border-white/50"></span>
                )}
              </span>
            ))}
            {isLoggedIn && (
              <span className="flex items-center">
                <span className="mx-1 h-6 border-l-2 border-white/50"></span>
                <NavLink
                  to="/my-profile"
                  className={({ isActive }) =>
                    `text-[16px] font-semibold tracking-wider uppercase py-2 px-[2x] transition border-b-2 border-transparent ${
                      isActive ? "text-white font-black" : "text-slate-100"
                    }`
                  }
                >
                  My Profile
                </NavLink>
              </span>
            )}

            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-800 text-white py-[14px] px-4 rounded-lg text-xs font-semibold tracking-wider uppercase hover:opacity-90 transition-opacity shrink-0 ml-2 font-cinzel"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  width="18"
                  height="18"
                >
                  <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5-5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
                </svg>
                Logout
              </button>
            ) : (
              <button
                onClick={() => navigate("/login")}
                className="flex items-center gap-2 bg-red-800 text-white py-[14px] px-4 rounded-lg text-xs font-semibold tracking-wider uppercase hover:opacity-90 transition-opacity shrink-0 ml-2 font-cinzel"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  width="18"
                  height="18"
                >
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
                Login
              </button>
            )}
          </nav>
        </div>
      </div>

      {/* Full-screen overlay menu - sm/md only, slides from left to cover UI */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-transform duration-300 ease-out ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="fixed inset-0 bg-[#1A1A1A] flex flex-col h-full w-full overflow-y-auto">
          {/* Close X button */}
          <button
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            className="absolute top-6 left-6 z-10 p-2 text-white hover:text-white/80 transition"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Logo + tagline at top - no margin */}
          <div className="flex flex-col items-center pt-0 pb-6 px-6">
            <NavLink
              to="/"
              className="flex flex-col items-center"
              onClick={() => setMobileOpen(false)}
            >
              <img
                src={logo}
                alt="The Second Wife"
                className="h-auto w-auto max-h-16 object-contain"
              />
            </NavLink>
          </div>

          {/* Nav links + Login - no lines, no gap */}
          <div className="flex flex-col gap-0 px-8">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `font-cinzel py-1 text-white uppercase tracking-wide font-semibold text-lg transition ${
                    isActive ? "text-white" : "hover:text-white/90"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {isLoggedIn && (
              <NavLink
                to="/my-profile"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `font-cinzel py-1 text-white uppercase tracking-wide font-semibold text-lg transition ${
                    isActive ? "text-white" : "hover:text-white/90"
                  }`
                }
              >
                MY PROFILE
              </NavLink>
            )}

            {/* Login button - no gap after last route */}
            {isLoggedIn ? (
              <button
                onClick={() => {
                  handleLogout();
                  setMobileOpen(false);
                }}
                className="flex items-center gap-2 bg-red-800 text-white py-[12px] px-4 rounded-lg text-sm font-semibold tracking-wider uppercase hover:opacity-90 transition w-fit font-cinzel"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  width="20"
                  height="20"
                >
                  <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5-5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
                </svg>
                Logout
              </button>
            ) : (
              <button
                onClick={() => {
                  navigate("/login");
                  setMobileOpen(false);
                }}
                className="flex items-center gap-2 bg-red-800 text-white py-[12px] px-4 rounded-lg text-sm font-semibold tracking-wider uppercase hover:opacity-90 transition w-fit font-cinzel"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  width="20"
                  height="20"
                >
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
                Login
              </button>
            )}
          </div>

          {/* Social icons - bottom */}
          <div className="mt-auto pt-10 pb-8 px-8 flex gap-6">
            <div className="flex  items-center gap-2 sm:gap-3 md:gap-4">
              <a
                href="#"
                className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-white transition-all duration-300"
              >
                <FaFacebookF size={20} />
              </a>

              <a
                href="#"
                className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-white transition-all duration-300"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="#"
                className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-white transition-all duration-300"
              >
                <IoLogoYoutube size={20} />
              </a>

              <a
                href="#"
                className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-transparent hover:bg-[#DA8700] text-white transition-all duration-300"
              >
                <BsTwitterX size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

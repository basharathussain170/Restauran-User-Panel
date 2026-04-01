import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/logo.svg";

export default function ScheduleTastingTopHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/menu", label: "Menu" },
    { to: "/catering", label: "Catering By Tray" },
    { to: "/schedule-tasting", label: "Schedule Tasting" },
    { to: "/contact-us", label: "Contact Us" },
  ];

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/20 bg-[#DA8700] text-white shadow-sm">
      <div className="mx-auto w-full max-w-[95rem] px-3 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-center sm:hidden">
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="absolute left-0 rounded-md p-2"
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          <Link to="/" className="shrink-0">
            <img
              src={logo}
              alt="The Second Wife"
              className="h-11 w-auto object-contain"
            />
          </Link>
          <button
            onClick={() => navigate("/login")}
            className="absolute right-0 top-1/2 -translate-y-1/2 rounded-lg bg-red-800 px-3 py-1.5 text-xs font-cinzel font-semibold uppercase tracking-wider text-white hover:bg-red-900 sm:text-sm"
          >
            Login
          </button>
        </div>

        <nav className="hidden min-h-[80px] items-center justify-center gap-4 text-xs font-cinzel font-semibold uppercase tracking-wider sm:flex sm:text-sm md:gap-6 md:text-base">
          <NavLink to="/" className="px-1.5 hover:text-white/80">Home</NavLink>
          <NavLink to="/menu" className="px-1.5 hover:text-white/80">Menu</NavLink>
          <NavLink to="/catering" className="px-1.5 hover:text-white/80">Catering By Tray</NavLink>
          <Link to="/" className="mx-2 shrink-0">
            <img
              src={logo}
              alt="The Second Wife"
              className="h-12 w-auto object-contain md:h-16"
            />
          </Link>
          <NavLink to="/schedule-tasting" className="px-1.5 hover:text-white/80">Schedule Tasting</NavLink>
          <NavLink to="/contact-us" className="px-1.5 hover:text-white/80">Contact Us</NavLink>
          <button
            onClick={() => navigate("/login")}
            className="rounded-lg bg-red-800 px-3 py-1.5 text-xs font-cinzel font-semibold uppercase tracking-wider text-white hover:bg-red-900 sm:text-sm"
          >
            Login
          </button>
        </nav>

        {mobileOpen && (
          <div className="fixed inset-0 z-[60] sm:hidden">
            <div className="absolute inset-0 bg-[#1A1A1A]">
              <button
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="absolute left-6 top-6 p-2 text-white"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="flex h-full flex-col overflow-y-auto px-8 pb-8 pt-20">
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className="font-cinzel py-1 text-lg font-semibold uppercase tracking-wide text-white"
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </div>
                <button
                  onClick={() => {
                    navigate("/login");
                    setMobileOpen(false);
                  }}
                  className="mt-3 w-fit rounded-lg bg-red-800 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-white"
                >
                  Login
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

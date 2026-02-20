import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";


const navItems = [
  { label: "HOME", to: "/" },
  { label: "MENU", to: "/menu" },
  { label: "CATERING", to: "/catering" },
  { label: "BOOK A TABLE", to: "/book-a-table" },
  { label: "ORDER ONLINE", to: "/order-online" },
  { label: "GALLERY", to: "/gallery" },
  { label: "BLOGS", to: "/blogs" },
  { label: "CONTACT US", to: "/contact-us" },
  { label: "ABOUT US", to: "/about-us" },
];

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-header text-white">
      <div className="relative flex items-center justify-between px-4 md:px-8 py-3">
<<<<<<< HEAD
        {/* <NavLink to="/" className="flex flex-col shrink-0" onClick={() => setMobileOpen(false)}>
=======
        
        {/* LOGO */}
        <NavLink
          to="/"
          className="flex flex-col shrink-0"
          onClick={() => setMobileOpen(false)}
        >
>>>>>>> b6be9771b777c7181bc7ba17264ce68e778cccd7
          <span className="text-lg md:text-xl font-bold tracking-widest uppercase">
            THE SECOND WIFE
          </span>

          <span className="text-xs text-tagline-red">
            its not what you think 😊
          </span>

          <span className="inline-block mt-1 px-2 py-0.5 bg-yellow-400 text-black text-[0.65rem] tracking-widest uppercase font-semibold w-fit">
            AUTHENTIC INDIAN FOOD
          </span>
<<<<<<< HEAD
        </NavLink> */}
=======
        </NavLink>

        {/* MOBILE MENU ICON */}
>>>>>>> b6be9771b777c7181bc7ba17264ce68e778cccd7
        <button
          className="lg:hidden p-2 text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
            )}
          </svg>
        </button>

        {/* NAV ROUTES */}
        <nav
          className={`${
            mobileOpen ? "flex" : "hidden"
          } lg:flex absolute lg:relative top-full left-0 right-0 lg:top-auto bg-header flex-col lg:flex-row items-center gap-1 mx-0 lg:mx-4 flex-1 justify-center py-4 lg:py-0`}
        >
          {navItems.map((item, i) => (
            <span key={item.to} className="flex items-center">
              <NavLink
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
<<<<<<< HEAD
                  [
                    'text-white/95 no-underline text-sm font-cinzel font-bold tracking-wider uppercase py-2 px-2 hover:text-white transition-colors',
                    isActive ? 'text-white' : '',
                  ].join(' ')
=======
                  `text-white/95 text-xs font-semibold tracking-wider uppercase py-2 px-2 transition ${
                    isActive ? "text-white" : "hover:text-white"
                  }`
>>>>>>> b6be9771b777c7181bc7ba17264ce68e778cccd7
                }
              >
                {item.label}
              </NavLink>

              {i < navItems.length - 1 && (
                <span className="text-white/50 text-xs mx-1">|</span>
              )}
            </span>
          ))}
        </nav>

        {/* LOGIN ROUTE BUTTON */}
        <button
          aria-label="Login"
          onClick={() => navigate("/login")}   //  ROUTE NAVIGATION
          className="flex items-center gap-2 bg-tagline-red text-white py-2 px-5 rounded text-xs font-semibold tracking-wider uppercase hover:opacity-90 transition-opacity shrink-0"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
          </svg>
          LOGIN
        </button>

      </div>
    </header>
  );
}

export default Header;
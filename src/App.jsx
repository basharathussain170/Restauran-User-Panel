import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Route, Routes } from "react-router-dom";
import { useLocation } from "react-router-dom";

import HomePage from "./pages/HomePage";
import MenuPage from "./pages/MenuPage";
import CateringPage from "./pages/CateringPage";
import BookTablePage from "./pages/BookTablePage";
import OrderOnlinePage from "./pages/OrderOnlinePage";
import GalleryPage from "./pages/GalleryPage";
import BlogsPage from "./pages/BlogsPage";
import ContactUsPage from "./pages/ContactUsPage";
import AboutUsPage from "./pages/AboutUsPage";
import Login from "./pages/Login";
import ForgetPassword from "./pages/Forgetpassword";
import Register from "./pages/Register";
import ScheduleTastingPage from "./pages/ScheduleTastingPage";
import CorporateLunch from "./pages/CorporateLunch";
import VerifyOtp from "./pages/VerifyOtp";
import ResetPassword from "./pages/ResetPassword";
import MyProfile from "./pages/MyProfile";

const SCROLL_THRESHOLD = 80;

function App() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const hideFooterRoutes = [
    "/menu",
    "/catering",
    "/book-a-table",
    "/gallery",
    "/blogs",
    "/login",
    "/forget-password",
    "/register",
    "/order-online",
    "/schedule-tasting",
    "/verify-otp",
    "/reset-password",
    "/my-profile",
  ];

  // ✅ Added for hiding header
  const hideHeaderRoutes = [
    "/login",
    "/forget-password",
    "/register",
    "/catering",
    "/schedule-tasting",
    "/verify-otp",
    "/reset-password",
  ];

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden w-full max-w-[100vw]">
      {/* ✅ Header hidden on auth pages */}
      {!hideHeaderRoutes.includes(location.pathname) && (
        <Header isScrolled={isScrolled} />
      )}

      <main
        className={`w-full overflow-x-hidden ${
          hideHeaderRoutes.includes(location.pathname)
            ? "pt-0"
            : isScrolled
              ? "pt-16 sm:pt-20 md:pt-20 lg:pt-24"
              : "pt-[5.5rem] sm:pt-24 md:pt-28 lg:pt-40"
        }`}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/corporate-lunch" element={<CorporateLunch />} />
          <Route path="/catering" element={<CateringPage />} />
          <Route path="/schedule-tasting" element={<ScheduleTastingPage />} />
          <Route path="/book-a-table" element={<BookTablePage />} />
          <Route path="/order-online" element={<OrderOnlinePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/contact-us" element={<ContactUsPage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />
          <Route path="/forget-password" element={<ForgetPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/login" element={<Login />} />
          <Route path="/my-profile" element={<MyProfile />} />
        </Routes>
      </main>

      {!hideFooterRoutes.includes(location.pathname) && <Footer />}
    </div>
  );
}

export default App;

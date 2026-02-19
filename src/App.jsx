import Header from './components/Header'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
 
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import CateringPage from './pages/CateringPage'
import BookTablePage from './pages/BookTablePage'
import OrderOnlinePage from './pages/OrderOnlinePage'
import GalleryPage from './pages/GalleryPage'
import BlogsPage from './pages/BlogsPage'
import ContactUsPage from './pages/ContactUsPage'
import AboutUsPage from './pages/AboutUsPage'
 
function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/catering" element={<CateringPage />} />
          <Route path="/book-a-table" element={<BookTablePage />} />
          <Route path="/order-online" element={<OrderOnlinePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/contact-us" element={<ContactUsPage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
 
export default App
 
 
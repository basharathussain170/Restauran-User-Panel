import Header from './components/Header'
import Hero from './components/Hero'
import HeroBuffet from './components/HeroBuffet'
import FeaturesSection from './components/FeaturesSection'
import AboutSection from './components/AboutSection'
import OrderOnlineSection from './components/OrderOnlineSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="pt-16">
        <Hero />
        <HeroBuffet />
        <FeaturesSection />
        <AboutSection />
        <OrderOnlineSection />
      </main>
      <Footer />
    </div>
  )
}

export default App

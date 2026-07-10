import './lib/smoothScroll.js'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Banks from './components/Banks.jsx'
import Testimonials from './components/Testimonials.jsx'
import Links from './components/Links.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import TopButton from './components/TopButton.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import SpaceIndicator from './components/SpaceIndicator.jsx'
import Loader from './components/Loader.jsx'
import AccessibilityWidget from './components/AccessibilityWidget.jsx'
import SoundToggle from './components/SoundToggle.jsx'

export default function App() {
  return (
    <div className="noise">
      <Loader />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-6 focus:py-3 focus:text-white"
      >
        דילוג לתוכן הראשי
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Banks />
        <Services />
        <Testimonials />
        <Links />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <SoundToggle />
      <TopButton />
      <SpaceIndicator />
      <AccessibilityWidget />
      <CustomCursor />
    </div>
  )
}

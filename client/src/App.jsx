import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import MobileMenu from './components/MobileMenu.jsx';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import Services from './components/Services.jsx';
import About from './components/About.jsx';
import Process from './components/Process.jsx';
import Testimonials from './components/Testimonials.jsx';
import FAQ from './components/FAQ.jsx';
import CTABanner from './components/CTABanner.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import FloatingWidgets from './components/FloatingWidgets.jsx';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Navbar onBurgerClick={() => setMenuOpen((o) => !o)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <Hero />
      <Stats />
      <Services />
      <About />
      <Process />
      <Testimonials />
      <FAQ />
      <CTABanner />
      <Contact />
      <Footer />

      <FloatingWidgets />
    </>
  );
}

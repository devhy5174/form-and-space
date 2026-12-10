import { useState } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import FloatingContact from './components/motion/FloatingContact';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Services from './sections/Services';
import Contact from './sections/Contact';

export default function App() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <>
      <Header navOpen={navOpen} setNavOpen={setNavOpen} />

      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
        <Contact />
      </main>

      <Footer />
      <FloatingContact hidden={navOpen} />
    </>
  );
}

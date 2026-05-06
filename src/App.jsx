import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import HMO from './sections/HMO';
import Activities from './sections/Activities';
import Hours from './sections/Hours';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import FloatingButtons from './sections/FloatingButtons';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <HMO />
        <Activities />
        <Hours />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}

import Navbar from '@/components/Navbar';
import Home from '@/components/Home';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Journey from '@/components/Journey';
import Skills from '@/components/Skills';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Projects />
        <Journey />
        <Skills />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import Features from '@/components/Features';
import Trust from '@/components/Trust';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Gallery />
      <Testimonials />
      <Features />
      <Trust />
      <Contact />
      <Footer />

      <div className="floating-buttons">
        <a href="https://wa.me/918336915555" className="whatsapp-float" target="_blank" aria-label="Chat on WhatsApp">
          <img src="/assets/images/whatsapp-icon.svg" alt="WhatsApp" />
        </a>
        <a href="tel:+918336915555" className="call-float" aria-label="Call Us">
          <img src="/assets/images/phone-icon.svg" alt="Call Us" />
        </a>
      </div>
    </main>
  );
}

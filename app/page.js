import Navbar from '@/components/Navbar';
import BackToTop from '@/components/BackToTop';
import Footer from '@/components/Footer';
import Hero from '@/components/sections/Hero';
import Marquee from '@/components/sections/Marquee';
import About from '@/components/sections/About';
import Tagline from '@/components/sections/Tagline';
import Expertise from '@/components/sections/Expertise';
import Services from '@/components/sections/Services';
import Industries from '@/components/sections/Industries';
import Timeline from '@/components/sections/Timeline';
import Pricing from '@/components/sections/Pricing';
import CtaBanner from '@/components/sections/CtaBanner';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Tagline />
        <Expertise />
        <Services />
        <Industries />
        <Timeline />
        <Pricing />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

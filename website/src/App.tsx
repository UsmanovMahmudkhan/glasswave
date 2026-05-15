import { useEffect } from 'react';
import Lenis from 'lenis';
import AmbientBackground from './components/AmbientBackground';
import DownloadSection from './components/DownloadSection';
import FAQSection from './components/FAQSection';
import FeaturesSection from './components/FeaturesSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import HowItWorks from './components/HowItWorks';
import Navigation from './components/Navigation';
import PageLoader from './components/PageLoader';
import PreviewSection from './components/PreviewSection';
import ProductStory from './components/ProductStory';
import ScrollProgress from './components/ScrollProgress';
import SoundfieldSection from './components/SoundfieldSection';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      anchors: true,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
    });

    let frame = 0;
    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <PageLoader />
      <AmbientBackground />
      <ScrollProgress />
      <Navigation />
      <main>
        <HeroSection />
        <ProductStory />
        <SoundfieldSection />
        <FeaturesSection />
        <HowItWorks />
        <PreviewSection />
        <DownloadSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}

export default App;

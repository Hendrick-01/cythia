import { useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HeroSection from './components/HeroSection';
import WhatYouWillLearn from './components/WhatYouWillLearn';
import SocialProof from './components/SocialProof';
import PainBlock from './components/PainBlock';
import BenefitsVisual from './components/BenefitsVisual';
import FinalCTA from './components/FinalCTA';
import VSLPage from './pages/VSLPage';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vsl" element={<VSLPage />} />
      </Routes>
    </BrowserRouter>
  );
}

function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden">
      <div className="noise-overlay"></div>
      
      {/* Background glow effects */}
      <div className="glow-box bg-vaporPrimary/30 w-[600px] h-[600px] top-[-200px] left-[-200px]" />
      <div className="glow-box bg-vaporSecondary/20 w-[800px] h-[800px] bottom-[20%] right-[-300px]" />

      {/* SECUENCIA FINAL (OBLIGATORIA) */}
      <HeroSection />
      <WhatYouWillLearn />
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 space-y-24">
        <PainBlock />
        <BenefitsVisual />
      </div>
      <SocialProof />
      <FinalCTA />
    </div>
  );
}

export default App;

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';

export default function VSLPage() {
  const [showButton, setShowButton] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Reveal animation
    gsap.from('.vsl-content', {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });

    // Simulated delay for CTA button (e.g., after 5 seconds or based on scroll)
    const timer = setTimeout(() => {
      setShowButton(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showButton) {
      gsap.from('.cta-btn-vsl', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.7)',
      });
    }
  }, [showButton]);

  return (
    <div className="min-h-screen bg-vaporBase text-vaporText font-body relative overflow-hidden flex flex-col items-center justify-center p-6 lg:p-12">
      <div className="noise-overlay"></div>
      
      {/* Background glow */}
      <div className="glow-box bg-vaporPrimary/10 w-[500px] h-[500px] top-[-100px] left-[-100px]" />
      <div className="glow-box bg-vaporSecondary/5 w-[600px] h-[600px] bottom-[-100px] right-[-100px]" />

      <div className="vsl-content max-w-4xl w-full text-center space-y-8 relative z-10">
        <h1 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight">
          Descubre cómo <span className="text-vaporPrimary neon-text-primary">transformar</span> tus finanzas desde hoy
        </h1>

        {/* Video Container - CLEAN & SHARP */}
        <div className="relative aspect-video w-full rounded-2xl overflow-hidden border-2 border-vaporPrimary/40 shadow-[0_0_60px_rgba(138,43,226,0.25)] bg-black">
          <iframe 
            className="absolute inset-0 w-full h-full z-10"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1" 
            title="VSL Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
          {/* No overlays here */}
        </div>

        {/* Call to Action - Delayed */}
        <div className="min-h-[120px] pt-8">
          {showButton && (
            <div className="cta-btn-vsl flex flex-col items-center space-y-4">
              <button 
                className="px-12 py-5 bg-gradient-to-r from-vaporPrimary to-vaporAccent hover:from-vaporAccent hover:to-vaporPrimary text-white font-heading font-black text-xl uppercase tracking-widest rounded-2xl shadow-[0_0_30px_rgba(138,43,226,0.5)] hover:shadow-[0_0_50px_rgba(255,45,149,0.7)] transition-all duration-300 transform hover:-translate-y-2 active:scale-95"
                onClick={() => window.open('https://calendly.com', '_blank')}
              >
                AGENDAR LLAMADA
              </button>
              <p className="text-vaporText/60 font-medium">Aplica lo aprendido con ayuda personalizada</p>
            </div>
          )}
        </div>
      </div>

      <button 
        onClick={() => navigate('/')}
        className="fixed top-8 left-8 text-vaporText/40 hover:text-vaporPrimary transition-colors flex items-center space-x-2 text-sm font-semibold group"
      >
        <span className="group-hover:-translate-x-1 transition-transform">←</span>
        <span>Volver</span>
      </button>
    </div>
  );
}

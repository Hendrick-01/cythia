import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function FinalCTA() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ctaBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(containerRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });

      // Constant intense pulse
      gsap.to(ctaBtnRef.current, {
        scale: 1.05,
        boxShadow: "0 0 50px rgba(138,43,226,1)",
        duration: 1.2,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative z-10 w-full py-40 bg-gradient-to-b from-vaporBase to-vaporBase border-t border-vaporPrimary/20 mt-20 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-vaporPrimary/10 blur-[150px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center relative z-10">
        <h2 className="text-4xl md:text-7xl font-bold font-heading text-white mb-8 leading-tight">
          Tu cambio financiero <span className="text-vaporPrimary neon-text-primary">empieza hoy</span>
        </h2>
        
        <div className="inline-block relative group mt-8">
          <button ref={ctaBtnRef}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-12 py-6 bg-gradient-to-r relative z-10 from-vaporPrimary to-vaporAccent overflow-hidden rounded-[2rem] text-white font-heading font-black text-2xl uppercase tracking-widest transition-all duration-300 shadow-[0_0_30px_rgba(138,43,226,0.6)]"
          >
            QUIERO VER LA CLASE GRATIS
          </button>
        </div>

        <p className="mt-8 text-vaporAccent font-black tracking-[0.3em] uppercase text-sm flex items-center space-x-3">
          <span className="w-2 h-2 rounded-full bg-vaporAccent animate-ping"></span>
          <span>Acceso inmediato • Cupos limitados esta semana</span>
        </p>
      </div>
    </section>
  );
}

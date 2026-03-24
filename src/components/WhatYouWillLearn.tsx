import { useEffect, useRef } from 'react';
import { CheckCircle } from 'lucide-react';
import gsap from 'gsap';

const learningPoints = [
  {
    title: "Cómo organizar tus finanzas y detectar fugas de dinero rápidamente",
    desc: "Aprende el método exacto para rastrear cada centavo y eliminar esos gastos 'fantasma' que están drenando tu cuenta bancaria sin que lo notes.",
  },
  {
    title: "Cuánto y qué tipo de seguro necesitas realmente (sin sobrepagar)",
    desc: "Descubre la fórmula para calcular tu protección ideal. Duerme tranquilo sabiendo que tienes lo justo, sin regalar dinero a las compañías de seguros.",
  },
  {
    title: "Cómo identificar y evitar seguros mal estructurados antes de contratarlos",
    desc: "Identifica las trampas en la letra pequeña. Aprende a diferenciar un seguro sólido de uno diseñado solo para beneficiar al banco, antes de firmar.",
  },
];

export default function WhatYouWillLearn() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.learn-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 90%',
        },
        y: 30,
        scale: 0.98,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative z-10 w-full py-24 px-6 lg:px-12 bg-vaporBase/20 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white">
            ¿Qué vas a <span className="text-vaporPrimary neon-text-primary">aprender?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {learningPoints.map((item, i) => (
            <div 
              key={i} 
              className="learn-card glassmorphism p-10 rounded-[2.5rem] border-2 border-transparent hover:border-vaporPrimary/60 hover:bg-vaporPrimary/5 hover:shadow-[0_0_40px_rgba(138,43,226,0.3)] transition-all duration-500 transform hover:-translate-y-3 group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-full bg-vaporPrimary/10 flex items-center justify-center mb-8 border border-vaporPrimary/30 group-hover:bg-vaporPrimary/30 group-hover:scale-110 transition-all duration-500 shadow-lg">
                <CheckCircle className="w-8 h-8 text-vaporPrimary" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-6 leading-tight group-hover:text-vaporPrimary transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-vaporText/70 text-lg leading-relaxed font-body">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
